import { motion } from "@/utils/motion";
import { Calendar, Code, Rocket, TrendingUp } from "lucide-react";

/*
  One milestone per row on a single vertical rail, so the history reads the same
  way on a phone, a tablet and a wide monitor.

  The previous version zig-zagged half-width cards either side of a centre line
  and dropped the vertical gap at the lg breakpoint, so on desktop the cards sat
  back to back, alternately stranded left and right of an empty middle column. A
  single rail with the dates as chips is shorter, easier to scan, and it matches
  the labelled sections above it on the About page.
*/
const milestones = [
  {
    label: "Q1 2025",
    title: "GlimmerInk founded",
    description: "Started the studio to build business websites and systems for Kenyan businesses.",
    icon: Calendar,
  },
  {
    label: "Q3 2025",
    title: "Websites and dashboards",
    description:
      "Focused on business websites and admin dashboards, building up a library of case studies.",
    icon: Code,
  },
  {
    label: "Q1 2026",
    title: "Larger client projects",
    description:
      "Delivered a hotel website with room browsing and reservation requests, and a corporate site for an agricultural trading company. An admin-backed trading platform is still in development.",
    icon: Rocket,
  },
  {
    label: "Now",
    title: "Taking on new projects",
    description: "Building websites, shops and systems for clients in Busia and across Kenya.",
    icon: TrendingUp,
    current: true,
  },
];

const HistoryTimeline = () => (
  <section className="py-12 md:py-16 2xl:py-24 container-page">
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14 xl:gap-20">
      {/* Heading and context, following the two sections above */}
      <div className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary dark:text-primary-light mb-2">
          Timeline
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          How GlimmerInk got here
        </h2>
        <p className="max-w-md text-gray-600 dark:text-gray-300 leading-relaxed">
          The studio is still young, so the history is short: a handful of builds, each one a little
          bigger than the last.
        </p>
      </div>

      {/* The rail */}
      <div className="relative min-w-0">
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-4 bottom-8 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent dark:via-primary-light/25"
        />

        <ol className="space-y-4">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;

            return (
              <motion.li
                key={milestone.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="relative pl-8 sm:pl-10"
              >
                {/* Node, filled with the page colour so it cuts the rail */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 h-3.5 w-3.5 rounded-full border-2 bg-background-light dark:bg-background-dark ${
                    milestone.current
                      ? "border-primary ring-4 ring-primary/10 dark:border-primary-light dark:ring-primary-light/15"
                      : "border-primary/45 dark:border-primary-light/40"
                  }`}
                />

                <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 sm:p-6 transition-colors duration-300 hover:border-primary/50 dark:hover:border-primary-light/50">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary dark:text-primary-light">
                        {milestone.label}
                      </p>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                        {milestone.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-xl bg-primary/10 dark:bg-primary/20 p-2">
                      <Icon
                        className="w-4 h-4 text-primary dark:text-primary-light"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

export default HistoryTimeline;
