import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="06 / Experience"
        title="Studio & Production Credits"
        description="Selected leadership and post-production roles across commercial studios and independent productions."
      />

      <div className="divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
        {PORTFOLIO_DATA.experience.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="grid gap-6 py-8 sm:py-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <span className="font-mono text-xs text-stone-500">{item.period}</span>
              <h3 className="mt-1.5 text-lg font-semibold text-[#f4f3ef]">{item.role}</h3>
              <p className="mt-0.5 text-sm text-stone-400">
                {item.studio} · {item.location}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="space-y-2.5 text-sm leading-relaxed text-stone-400 sm:text-base">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-stone-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
