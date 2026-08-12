"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EVENT } from "@/lib/config";
import { PalmLeaf, Scooter, GoanHouse, SunBurst, WaveLine, StickerBadge } from "@/components/ui/goa-doodles";

const easeOut = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-6 sm:px-8 sm:pt-10 lg:pb-24">
      {/* Decorative doodles — original SVGs, purely ambient, ignored by screen readers */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-6 top-16 w-28 opacity-90 sm:w-40 lg:w-48"
        initial={{ opacity: 0, y: -16, rotate: -8 }}
        animate={{ opacity: 0.95, y: 0, rotate: -6 }}
        transition={{ duration: 0.9, ease: easeOut }}
      >
        <PalmLeaf className="w-full" />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-3 top-6 w-16 sm:w-24 lg:right-10 lg:w-28"
        initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
        style={{ animation: "spin 22s linear infinite" }}
      >
        <SunBurst className="w-full" />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-8 right-2 hidden w-24 sm:block lg:right-16 lg:w-32"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: easeOut, delay: 0.3 }}
      >
        <Scooter className="w-full" />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-2 left-4 hidden w-20 sm:block lg:left-24 lg:w-24"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeOut, delay: 0.25 }}
      >
        <GoanHouse className="w-full" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mb-5 flex justify-center"
        >
          <StickerBadge label={EVENT.hashtags[1]} rotate={-4} bg="var(--goa-yellow)" color="var(--goa-ink)" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.08 }}
          className="font-display text-5xl font-semibold uppercase leading-[0.95] text-goa-cream sm:text-7xl lg:text-8xl"
        >
          HH Goa
          <br />
          <span className="text-goa-yellow">2026</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.16 }}
          className="mx-auto mt-4 max-w-xl font-display text-2xl font-medium uppercase leading-tight text-goa-pink sm:text-4xl"
        >
          Frame your builder
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.24 }}
          className="mx-auto mt-5 max-w-md text-base text-goa-cream/85 sm:text-lg"
        >
          {EVENT.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.32 }}
          className="mt-9 flex flex-col items-center gap-3"
        >
          <Link
            href="/create"
            className="group inline-flex items-center gap-2 rounded-full border-[3px] border-goa-ink bg-goa-pink px-8 py-4 font-display text-lg font-semibold uppercase tracking-wide text-goa-white shadow-[5px_5px_0_var(--goa-ink)] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--goa-ink)] active:translate-y-0 active:shadow-[3px_3px_0_var(--goa-ink)]"
          >
            <span className="text-2xl leading-none">+</span> Upload your photo
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-goa-cream/70">
            JPG · PNG · HEIC
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex justify-center text-goa-cream/40"
        >
          <WaveLine className="h-6 w-40" />
        </motion.div>
      </div>
    </section>
  );
}
