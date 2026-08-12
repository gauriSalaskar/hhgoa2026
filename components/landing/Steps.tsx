"use client";

import { motion } from "framer-motion";
import { WaveLine } from "@/components/ui/goa-doodles";

const steps = [
  {
    mark: "①",
    title: "Upload your photo",
    body: "Drop in a real JPG, PNG or HEIC — your own face, not a stock photo.",
  },
  {
    mark: "②",
    title: "Frame it your way",
    body: "Zoom, pan and position it exactly how you want inside the card.",
  },
  {
    mark: "③",
    title: "Add your builder details",
    body: "Name, stack, and the builder class that fits how you ship.",
  },
  {
    mark: "④",
    title: "Ship your frame",
    body: "Download the real PNG and post it to X with your link.",
  },
];

export function Steps() {
  return (
    <section className="relative bg-goa-cream px-5 py-16 text-goa-ink sm:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center gap-3 sm:mb-14">
          <WaveLine className="h-5 w-16 text-goa-pink" />
          <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-goa-green-950 sm:text-3xl">
            How it works
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border-[3px] border-goa-ink bg-goa-white p-5 shadow-[4px_4px_0_var(--goa-ink)]"
            >
              <div className="font-display text-3xl text-goa-pink">{step.mark}</div>
              <h3 className="mt-2 font-display text-lg font-semibold uppercase text-goa-green-950">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-goa-ink/75">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
