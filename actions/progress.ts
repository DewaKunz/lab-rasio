"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { AposStage } from "@prisma/client";
import prisma from "@/lib/prisma";
import { saveStoredStageProgress, StageKey } from "@/lib/store";

export interface SaveStageProgressInput {
  studentId?: string;
  studentName?: string;
  studentClass?: string;
  stage: "AKSI" | "PROSES" | "OBJEK" | "SKEMA";
  isCompleted: boolean;
  score: number;
}

export async function saveStageProgressAction(input: SaveStageProgressInput) {
  const cookieStore = cookies();
  const cookieId = cookieStore.get("student_id")?.value;
  const rawCookieName = cookieStore.get("student_name")?.value;
  const rawCookieClass = cookieStore.get("student_class")?.value;

  const studentName = (
    input.studentName ||
    (rawCookieName ? decodeURIComponent(rawCookieName) : "")
  ).trim();
  const studentClass = (
    input.studentClass ||
    (rawCookieClass ? decodeURIComponent(rawCookieClass) : "Kelas 6 SD")
  ).trim();
  const sessionStudentId = input.studentId || cookieId;

  if (!studentName && !sessionStudentId) {
    return { success: false, error: "Identitas murid belum ditemukan." };
  }

  const stageKey = input.stage.toLowerCase() as StageKey;
  const identifier = studentName || sessionStudentId!;

  // 1. Save to local/tmp store
  const stored = saveStoredStageProgress(
    identifier,
    studentClass,
    stageKey,
    input.isCompleted,
    input.score
  );

  // 2. Save to Prisma PostgreSQL if connected
  try {
    let student = sessionStudentId
      ? await prisma.student.findUnique({ where: { id: sessionStudentId } })
      : null;

    if (!student && studentName) {
      student = await prisma.student.findFirst({
        where: {
          name: {
            equals: studentName,
            mode: "insensitive",
          },
        },
      });
    }

    if (!student) {
      student = await prisma.student.create({
        data: {
          name: studentName || stored.name,
          class: studentClass || "Kelas 6 SD",
        },
      });
    } else if (studentClass && student.class !== studentClass) {
      student = await prisma.student.update({
        where: { id: student.id },
        data: { class: studentClass },
      });
    }

    const existingProgress = await prisma.aposProgress.findUnique({
      where: {
        studentId_stage: {
          studentId: student.id,
          stage: input.stage as AposStage,
        },
      },
    });

    await prisma.aposProgress.upsert({
      where: {
        studentId_stage: {
          studentId: student.id,
          stage: input.stage as AposStage,
        },
      },
      update: {
        isCompleted: Boolean(existingProgress?.isCompleted || input.isCompleted),
        score: Math.max(existingProgress?.score ?? 0, input.score),
      },
      create: {
        studentId: student.id,
        stage: input.stage as AposStage,
        isCompleted: input.isCompleted,
        score: input.score,
      },
    });
  } catch (dbErr) {
    console.warn("Prisma offline / using store for stage progress:", dbErr);
  }

  try {
    revalidatePath("/guru");
  } catch {
    // ignore in non-request contexts
  }

  return { success: true };
}
