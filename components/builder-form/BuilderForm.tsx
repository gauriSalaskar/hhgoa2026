"use client";

import { BUILDER_CLASSES, BUILD_SIGNALS, type BuilderClass, type BuildSignal } from "@/lib/config";

export type BuilderFormValues = {
  name: string;
  role: string;
  builderClass: BuilderClass | "";
  currentlyShipping: string;
  buildSignal: BuildSignal[];
};

type Props = {
  values: BuilderFormValues;
  onChange: (values: BuilderFormValues) => void;
};

const inputClass =
  "w-full rounded-xl border-[2.5px] border-goa-ink bg-goa-white px-4 py-3 font-body text-sm text-goa-ink placeholder:text-goa-ink/35 focus:outline-none focus:ring-2 focus:ring-goa-pink";

export function BuilderForm({ values, onChange }: Props) {
  const set = <K extends keyof BuilderFormValues>(key: K, val: BuilderFormValues[K]) =>
    onChange({ ...values, [key]: val });

  const toggleSignal = (signal: BuildSignal) => {
    const has = values.buildSignal.includes(signal);
    set(
      "buildSignal",
      has ? values.buildSignal.filter((s) => s !== signal) : [...values.buildSignal, signal]
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wide text-goa-ink/70">
          Name <span className="text-goa-pink">*</span>
        </label>
        <input
          id="name"
          className={inputClass}
          placeholder="Your name"
          maxLength={40}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="role" className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wide text-goa-ink/70">
          Stack / role <span className="text-goa-pink">*</span>
        </label>
        <input
          id="role"
          className={inputClass}
          placeholder="e.g. Full-stack engineer"
          maxLength={40}
          value={values.role}
          onChange={(e) => set("role", e.target.value)}
        />
      </div>

      <div>
        <span className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wide text-goa-ink/70">
          Builder class <span className="text-goa-pink">*</span>
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {BUILDER_CLASSES.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => set("builderClass", cls)}
              className={`rounded-full border-2 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wide transition ${
                values.builderClass === cls
                  ? "border-goa-ink bg-goa-pink text-goa-white shadow-[2px_2px_0_var(--goa-ink)]"
                  : "border-goa-ink/25 bg-goa-white text-goa-ink/70 hover:border-goa-ink"
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="shipping"
          className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wide text-goa-ink/70"
        >
          Currently shipping <span className="text-goa-ink/40 normal-case">(optional)</span>
        </label>
        <input
          id="shipping"
          className={inputClass}
          placeholder="What are you building right now?"
          maxLength={60}
          value={values.currentlyShipping}
          onChange={(e) => set("currentlyShipping", e.target.value)}
        />
      </div>

      <div>
        <span className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wide text-goa-ink/70">
          Build signal <span className="text-goa-ink/40 normal-case">(optional)</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {BUILD_SIGNALS.map((signal) => (
            <button
              key={signal}
              type="button"
              onClick={() => toggleSignal(signal)}
              className={`rounded-full border-2 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wide transition ${
                values.buildSignal.includes(signal)
                  ? "border-goa-ink bg-goa-green-600 text-goa-white"
                  : "border-goa-ink/25 bg-goa-white text-goa-ink/70 hover:border-goa-ink"
              }`}
            >
              {signal}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
