import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  safelist: [
    // Colors used in RankBadge and gradients
    "bg-slate-300","text-slate-900",
    "bg-amber-600","bg-amber-700","bg-amber-800","text-amber-50",
    "bg-zinc-300","bg-zinc-400","bg-zinc-500","text-zinc-900",
    "bg-yellow-400","bg-yellow-500","bg-yellow-600",
    "bg-indigo-400","bg-indigo-500","bg-indigo-600",
    "bg-fuchsia-500",
    "text-yellow-900","text-yellow-50","text-indigo-50","text-indigo-900","text-fuchsia-50",
    "bg-white/5","border-white/10","ring-white/10",
    "from-emerald-400","to-cyan-400",
    "lg:grid-cols-12","lg:col-span-3","lg:col-span-9",
  ],
  plugins: [],
};

export default config;