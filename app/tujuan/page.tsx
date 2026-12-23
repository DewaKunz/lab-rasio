"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Target,
  Volume2,
  VolumeX,
  Sparkles,
  Rocket,
} from "lucide-react";
import { soundFx } from "@/lib/audio";
import MascotBubble from "@/components/MascotBubble";

export default function TujuanPembelajaranPage() {
  const [studentName, setStudentName] = useState("Petualang");
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedName = localStorage.getItem("lab_rasio_student_name");
      if (storedName) setStudentName(storedName);
    }
  }, []);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const handleStartClick = () => {
    if (soundEnabled) {
      soundFx.playSuccess();
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white px-3.5 sm:px-5 py-2 sm:py-2.5 font-black text-xs sm:text-sm text-slate-800 border-b-4 border-slate-300 shadow-md hover:bg-slate-50 active:translate-y-1 transition touch-manipulation"
        >
          <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          <span>Kembali ke Peta</span>
        </Link>

        <button
          type="button"
          onClick={handleToggleSound}
          className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white px-3 sm:px-4 py-2 font-black text-xs text-slate-700 border-b-4 border-slate-300 shadow-md hover:bg-slate-50 active:translate-y-1 transition touch-manipulation"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-4 w-4 text-emerald-600" />
              <span>Suara: ON 🔊</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-slate-400" />
              <span>Suara: OFF 🔇</span>
            </>
          )}
        </button>
      </div>

      {/* Friendly Mascot Welcome */}
      <MascotBubble
        message={`Halo ${studentName}! 👋 Sebelum mulai bermain, yuk baca dulu tujuan belajar kita hari ini bersama Robi!`}
        emotion="happy"
        mascotName="Robi si Robot Lab 🤖"
      />

      {/* Main Learning Objective Card */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="game-card-3d border-sky-500 bg-white p-6 sm:p-10 text-center space-y-6"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 border-2 border-sky-300 px-4 py-1.5 text-xs sm:text-sm font-black text-sky-900 uppercase tracking-wider">
          <Target className="h-4 w-4 sm:h-5 sm:w-5 text-sky-600" />
          <span>Tujuan Pembelajaran</span>
        </div>

        <div className="mx-auto max-w-2xl rounded-3xl border-4 border-b-8 border-amber-400 bg-gradient-to-br from-amber-50 via-yellow-50 to-white p-6 sm:p-8 shadow-inner space-y-3">
          <div className="flex justify-center">
            <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-3xl bg-amber-400 text-4xl sm:text-5xl shadow-lg border-b-4 border-amber-600">
              🎯
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-snug">
            Siswa dapat mengenal nilai rasio
          </h1>

          <p className="text-sm sm:text-base font-bold text-slate-600 max-w-lg mx-auto leading-relaxed">
            Melalui 4 tahap permainan seru (Aksi, Proses, Objek, dan Skema), kamu akan belajar membandingkan dua jumlah benda dan memahami nilai rasio dengan cara yang menyenangkan!
          </p>
        </div>

        {/* 4 Quick Stage Preview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left max-w-3xl mx-auto">
          <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/70 p-3.5">
            <span className="text-xs font-black text-rose-700 block">1. Aksi 🚀</span>
            <p className="text-xs font-bold text-slate-600 mt-0.5">
              Susun keping merah &amp; biru ke dalam gelas ukur.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-amber-200 bg-amber-50/70 p-3.5">
            <span className="text-xs font-black text-amber-700 block">2. Proses ⚡</span>
            <p className="text-xs font-bold text-slate-600 mt-0.5">
              Gandakan paket keping dan amati polanya.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-3.5">
            <span className="text-xs font-black text-emerald-700 block">3. Objek 📦</span>
            <p className="text-xs font-bold text-slate-600 mt-0.5">
              Cocokkan kartu rasio yang nilainya sama.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-purple-200 bg-purple-50/70 p-3.5">
            <span className="text-xs font-black text-purple-700 block">4. Skema 👑</span>
            <p className="text-xs font-bold text-slate-600 mt-0.5">
              Racik minuman kafe sesuai resep rasio.
            </p>
          </div>
        </div>

        {/* Primary CTA to Enter Stage 1 */}
        <div className="pt-2 flex justify-center">
          <Link
            href="/aksi"
            onClick={handleStartClick}
            className="w-full sm:w-auto btn-game-green min-h-14 sm:min-h-16 px-8 sm:px-12 text-lg sm:text-xl touch-manipulation"
          >
            <Rocket className="h-5 w-5 sm:h-6 sm:w-6 mr-2" />
            <span>Siap! Mulai Tahap 1: Aksi</span>
            <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 ml-2" />
          </Link>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-400">
          <Sparkles className="h-4 w-4 text-amber-500" />
          <span>Di akhir petualangan nanti ada rangkuman materi untukmu!</span>
        </div>
      </motion.section>
    </div>
  );
}
