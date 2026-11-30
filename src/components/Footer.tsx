import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.06] bg-[#070708] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-stone-500 sm:flex-row">
        <p>
          © {CURRENT_YEAR} {PORTFOLIO_DATA.profile.name} — {PORTFOLIO_DATA.profile.role}
        </p>
        <a href="#hero" className="transition-colors hover:text-stone-300">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
};
