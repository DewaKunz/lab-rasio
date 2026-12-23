import fs from "fs";
import path from "path";

export interface StoredStudentProgress {
  isCompleted: boolean;
  score: number;
}

export interface StoredReflection {
  dailyExample: string;
  understoodText: string;
  confusedText: string;
  createdAt: string;
}

export interface StoredStudent {
  id: string;
  name: string;
  class: string;
  createdAt: string;
  progress: {
    aksi: StoredStudentProgress;
    proses: StoredStudentProgress;
    objek: StoredStudentProgress;
    skema: StoredStudentProgress;
  };
  completionRate: number;
  reflection: StoredReflection | null;
}

export type StageKey = "aksi" | "proses" | "objek" | "skema";

const REPO_STORE_PATH = path.join(process.cwd(), "data", "store.json");
const TMP_STORE_PATH = path.join("/tmp", "lab-rasio-store.json");

function getActiveStorePath(): string {
  // On Vercel serverless, process.cwd() is read-only (/var/task). Use /tmp for writable fallback.
  if (process.env.VERCEL) {
    return TMP_STORE_PATH;
  }
  return REPO_STORE_PATH;
}

function ensureStoreFile(): string {
  const activePath = getActiveStorePath();

  try {
    if (activePath === TMP_STORE_PATH) {
      if (!fs.existsSync(TMP_STORE_PATH)) {
        if (fs.existsSync(REPO_STORE_PATH)) {
          const initial = fs.readFileSync(REPO_STORE_PATH, "utf8");
          fs.writeFileSync(TMP_STORE_PATH, initial, "utf8");
        } else {
          fs.writeFileSync(TMP_STORE_PATH, JSON.stringify({ students: [] }, null, 2), "utf8");
        }
      }
      return TMP_STORE_PATH;
    }

    const dir = path.dirname(activePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(activePath)) {
      fs.writeFileSync(activePath, JSON.stringify({ students: [] }, null, 2), "utf8");
    }
    return activePath;
  } catch (err) {
    console.warn("Could not ensure primary store file, falling back to /tmp:", err);
    try {
      if (!fs.existsSync(TMP_STORE_PATH)) {
        const seed = fs.existsSync(REPO_STORE_PATH)
          ? fs.readFileSync(REPO_STORE_PATH, "utf8")
          : JSON.stringify({ students: [] }, null, 2);
        fs.writeFileSync(TMP_STORE_PATH, seed, "utf8");
      }
    } catch {
      // ignore
    }
    return TMP_STORE_PATH;
  }
}

export function getStoredStudents(): StoredStudent[] {
  const storePath = ensureStoreFile();
  try {
    if (!fs.existsSync(storePath)) return [];
    const content = fs.readFileSync(storePath, "utf8");
    const data = JSON.parse(content);
    return Array.isArray(data.students) ? data.students : [];
  } catch (err) {
    console.error("Error reading store.json:", err);
    return [];
  }
}

export function saveStoredStudents(students: StoredStudent[]): void {
  const storePath = ensureStoreFile();
  try {
    fs.writeFileSync(storePath, JSON.stringify({ students }, null, 2), "utf8");
  } catch (err) {
    // Fallback to /tmp if writing to repo path failed (e.g. EROFS)
    if (storePath !== TMP_STORE_PATH) {
      try {
        fs.writeFileSync(TMP_STORE_PATH, JSON.stringify({ students }, null, 2), "utf8");
        return;
      } catch (tmpErr) {
        console.error("Error saving fallback store:", tmpErr);
      }
    }
    console.error("Error saving store.json:", err);
  }
}

function recalculateCompletionRate(progress: StoredStudent["progress"]): number {
  const stages = [progress.aksi, progress.proses, progress.objek, progress.skema];
  const completedCount = stages.filter((s) => s.isCompleted).length;
  return Math.round((completedCount / 4) * 100);
}

export function upsertStoredStudent(
  name: string,
  studentClass: string = "Kelas 6 SD",
  preferredId?: string
): StoredStudent {
  const students = getStoredStudents();
  const trimmedName = name.trim();

  const existing = students.find(
    (s) =>
      s.name.toLowerCase() === trimmedName.toLowerCase() ||
      (preferredId && s.id === preferredId)
  );

  if (existing) {
    existing.class = studentClass || existing.class;
    saveStoredStudents(students);
    return existing;
  }

  const newStudent: StoredStudent = {
    id: preferredId || "student-" + Date.now(),
    name: trimmedName,
    class: studentClass || "Kelas 6 SD",
    createdAt: new Date().toISOString(),
    progress: {
      aksi: { isCompleted: false, score: 0 },
      proses: { isCompleted: false, score: 0 },
      objek: { isCompleted: false, score: 0 },
      skema: { isCompleted: false, score: 0 },
    },
    completionRate: 0,
    reflection: null,
  };

  students.unshift(newStudent);
  saveStoredStudents(students);
  return newStudent;
}

export function saveStoredStageProgress(
  studentIdentifier: string,
  studentClass: string = "Kelas 6 SD",
  stage: StageKey,
  isCompleted: boolean,
  score: number
): StoredStudent {
  const students = getStoredStudents();
  const trimmedIdent = studentIdentifier.trim();
  const lowerIdent = trimmedIdent.toLowerCase();

  let student = students.find(
    (s) => s.id === trimmedIdent || s.name.toLowerCase() === lowerIdent
  );

  if (!student) {
    student = {
      id: trimmedIdent.startsWith("student-") ? trimmedIdent : "student-" + Date.now(),
      name: trimmedIdent.startsWith("student-") ? "Siswa Lab Rasio" : trimmedIdent,
      class: studentClass || "Kelas 6 SD",
      createdAt: new Date().toISOString(),
      progress: {
        aksi: { isCompleted: false, score: 0 },
        proses: { isCompleted: false, score: 0 },
        objek: { isCompleted: false, score: 0 },
        skema: { isCompleted: false, score: 0 },
      },
      completionRate: 0,
      reflection: null,
    };
    students.unshift(student);
  } else if (studentClass) {
    student.class = studentClass;
  }

  const prev = student.progress[stage];
  student.progress[stage] = {
    isCompleted: prev.isCompleted || isCompleted,
    score: Math.max(prev.score, score),
  };
  student.completionRate = recalculateCompletionRate(student.progress);

  const remaining = students.filter((s) => s.id !== student!.id);
  saveStoredStudents([student, ...remaining]);
  return student;
}

export function saveStoredReflection(
  studentIdentifier: string, // id or name
  dailyExample: string,
  understoodText: string,
  confusedText: string,
  studentClass: string = "Kelas 6 SD"
): StoredStudent {
  const students = getStoredStudents();
  const trimmedIdent = studentIdentifier.trim();
  const lowerIdent = trimmedIdent.toLowerCase();

  let student = students.find(
    (s) => s.id === trimmedIdent || s.name.toLowerCase() === lowerIdent
  );

  if (!student) {
    student = {
      id: "student-" + Date.now(),
      name: trimmedIdent.startsWith("student-") ? "Siswa Lab Rasio" : trimmedIdent,
      class: studentClass || "Kelas 6 SD",
      createdAt: new Date().toISOString(),
      progress: {
        aksi: { isCompleted: true, score: 100 },
        proses: { isCompleted: true, score: 100 },
        objek: { isCompleted: true, score: 100 },
        skema: { isCompleted: true, score: 100 },
      },
      completionRate: 100,
      reflection: null,
    };
    students.unshift(student);
  } else if (studentClass) {
    student.class = studentClass;
  }

  // Update reflection
  student.reflection = {
    dailyExample: dailyExample.trim(),
    understoodText: understoodText.trim(),
    confusedText: confusedText.trim(),
    createdAt: new Date().toISOString(),
  };

  // Mark Skema completed (and preserve existing stage completions)
  student.progress.skema = { isCompleted: true, score: 100 };
  student.completionRate = Math.max(
    student.completionRate,
    recalculateCompletionRate(student.progress)
  );

  const remaining = students.filter((s) => s.id !== student!.id);
  const updatedList = [student, ...remaining];

  saveStoredStudents(updatedList);
  return student;
}
