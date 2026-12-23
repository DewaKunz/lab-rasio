"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Home,
  Rocket,
  Scale,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { soundFx } from "@/lib/audio";
import MascotBubble from "@/components/MascotBubble";

export default function RangkumanMateriPage() {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handlePop = () => {
    if (soundEnabled) soundFx.playPop();
  };

  return (
    <div className="space-y-6 pb-20">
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
          onClick={() => setSoundEnabled((prev) => !prev)}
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

      {/* Mascot Bubble */}
      <MascotBubble
        message="Hebat sekali! 🎉 Ini dia rangkuman materi tentang nilai rasio supaya kamu makin ingat apa yang sudah dipelajari hari ini!"
        emotion="celebrating"
        mascotName="Robi si Robot Lab 🤖"
      />

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border-4 border-b-8 border-indigo-600 bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-500 p-6 sm:p-8 text-white shadow-2xl">
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/25 px-4 py-1 text-xs font-black uppercase tracking-wider backdrop-blur-sm">
              <BookOpen className="h-4 w-4" />
              <span>Penutup Petualangan &bull; Kelas 6 SD</span>
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black drop-shadow">
              Rangkuman Materi: Mengenal Nilai Rasio 📚
            </h1>
            <p className="text-sky-100 text-sm sm:text-base font-bold max-w-xl">
              Intisari materi perbandingan dan nilai rasio dari seluruh tahap eksperimen di Laboratorium Rasio.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-3xl border-4 border-sky-200 bg-white px-5 py-3 text-slate-900 shadow-xl shrink-0">
            <span className="text-3xl">🎓</span>
            <div className="text-left">
              <span className="text-xs font-black text-indigo-700 uppercase block">
                Tujuan Tercapai
              </span>
              <span className="text-base sm:text-lg font-black text-slate-900">
                Mengenal Nilai Rasio ✅
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Pengertian Rasio */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="game-card-3d border-rose-400 bg-white p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-500 text-white text-2xl font-black shadow border-b-4 border-rose-700">
              1
            </span>
            <div>
              <span className="text-xs font-black uppercase text-rose-600 block">
                Konsep Dasar
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Apa Itu Rasio?
              </h2>
            </div>
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
            <strong>Rasio</strong> adalah cara membandingkan dua besaran atau jumlah benda. Rasio ditulis menggunakan tanda titik dua (<code className="rounded bg-rose-100 px-2 py-0.5 text-rose-800 font-black">a : b</code>) dan dibaca <em>&ldquo;a banding b&rdquo;</em>.
          </p>
          <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-3.5 text-xs sm:text-sm font-black text-rose-950">
            🔴🔴 vs 🔵🔵🔵 &rarr; Ditulis <span className="bg-white px-2 py-0.5 rounded-lg border border-rose-300">2 : 3</span> (2 merah banding 3 biru).
          </div>
        </motion.div>

        {/* Card 2: Urutan & Nilai Rasio */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="game-card-3d border-amber-400 bg-white p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-amber-950 text-2xl font-black shadow border-b-4 border-amber-600">
              2
            </span>
            <div>
              <span className="text-xs font-black uppercase text-amber-700 block">
                Aturan Penting
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Urutan Tidak Boleh Terbalik!
              </h2>
            </div>
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
            Setiap rasio memiliki <strong>nilai rasio</strong> (dapat dilihat seperti pecahan <code className="rounded bg-amber-100 px-2 py-0.5 text-amber-900 font-black">a/b</code>). Karena itu, posisi angka pertama dan kedua harus sesuai urutan benda yang dibandingkan.
          </p>
          <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-3.5 text-xs sm:text-sm font-black text-amber-950">
            ⚠️ Rasio <strong>2 : 3</strong> (nilai 2/3) berbeda dengan <strong>3 : 2</strong> (nilai 3/2)!
          </div>
        </motion.div>

        {/* Card 3: Rasio Senilai */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="game-card-3d border-emerald-400 bg-white p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white text-2xl font-black shadow border-b-4 border-emerald-700">
              <Scale className="h-6 w-6" />
            </span>
            <div>
              <span className="text-xs font-black uppercase text-emerald-700 block">
                Tahap Proses &amp; Objek
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Rasio Senilai (Nilai Tetap Sama)
              </h2>
            </div>
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
            Jika kedua bilangan pada rasio <strong>dikalikan</strong> dengan angka yang sama (misalnya 2&times; atau 3&times;), maka <strong>nilai rasionya tetap sama</strong> atau disebut <em>rasio senilai</em>.
          </p>
          <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-3.5 text-xs sm:text-sm font-black text-emerald-950">
            ✨ 1 : 2 = 2 : 4 = 3 : 6 (semuanya punya nilai rasio 1/2!)
          </div>
        </motion.div>

        {/* Card 4: Menyederhanakan & Penerapan */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="game-card-3d border-purple-400 bg-white p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500 text-white text-2xl font-black shadow border-b-4 border-purple-700">
              <Sparkles className="h-6 w-6" />
            </span>
            <div>
              <span className="text-xs font-black uppercase text-purple-700 block">
                Tahap Skema
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Rasio dalam Kehidupan Sehari-hari
              </h2>
            </div>
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
            Nilai rasio dipakai saat membuat resep minuman atau makanan! Kita juga bisa <strong>menyederhanakan</strong> rasio dengan membagi kedua angka dengan pembagi yang sama.
          </p>
          <div className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-3.5 text-xs sm:text-sm font-black text-purple-950">
            🍹 Resep 1 sirup : 4 air &rarr; Jika 3 gelas sirup, perlu <strong>12 gelas air</strong>!
          </div>
        </motion.div>
      </section>

      {/* Key Takeaways Banner */}
      <section className="rounded-3xl border-4 border-b-8 border-teal-400 bg-white p-5 sm:p-7 shadow-xl space-y-4">
        <div className="flex items-center gap-2.5 text-teal-900">
          <CheckCircle2 className="h-6 w-6 text-teal-600 shrink-0" />
          <h3 className="text-lg sm:text-xl font-black">
            Ingat 3 Poin Utama Nilai Rasio:
          </h3>
        </div>
        <ul className="space-y-2 text-sm sm:text-base font-bold text-slate-700">
          <li className="flex items-start gap-2">
            <span className="text-teal-600 font-black">1.</span>
            <span>Rasio membandingkan dua jumlah dengan tanda <code className="rounded bg-slate-100 px-1.5 font-black text-slate-900">:</code> (contoh: 2 : 3).</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-600 font-black">2.</span>
            <span>Mengalikan atau membagi kedua sisi dengan angka yang sama tidak mengubah nilai rasio.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-600 font-black">3.</span>
            <span>Bentuk paling sederhana memudahkan kita mengenali apakah dua rasio senilai atau tidak.</span>
          </li>
        </ul>

        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            onClick={handlePop}
            className="w-full sm:w-auto btn-game-yellow min-h-14 sm:min-h-16 px-8 text-base sm:text-lg touch-manipulation"
          >
            <Home className="h-5 w-5 mr-2" />
            <span>Kembali ke Peta Petualangan 🗺️</span>
          </Link>

          <Link
            href="/aksi"
            onClick={handlePop}
            className="w-full sm:w-auto btn-game-green min-h-14 sm:min-h-16 px-8 text-base sm:text-lg touch-manipulation"
          >
            <Rocket className="h-5 w-5 mr-2" />
            <span>Mainkan Lagi dari Tahap 1 🚀</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
