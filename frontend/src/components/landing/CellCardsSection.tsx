import React from 'react';
import { Link } from 'react-router-dom';

const CELL_IMAGES = [
  { id: 'agritech', name: 'AgriTech', src: '/images/agritech.png' },
  { id: 'skill-development', name: 'Skill Development', src: '/images/skill_development.png' },
  { id: 'startup-cell', name: 'Startup', src: '/images/startup_cell.png' },
  { id: 'family-business', name: 'Family Business', src: '/images/family_business.png' },
  { id: 'talent-readiness', name: 'Talent Readiness', src: '/images/talent_readiness.png' },
  { id: 'research-innovation', name: 'Research & Innovation', src: '/images/research_and_innovation.png' },
  { id: 'ai-in-business', name: 'AI in Business', src: '/images/ai_in_business.png' },
];

const CellImageCards: React.FC<{ copy?: boolean }> = ({ copy = false }) => (
  <ul className="flex shrink-0 items-center gap-x-10 pr-10" aria-hidden={copy || undefined}>
    {CELL_IMAGES.map((cell) => (
      <li key={cell.id} className="shrink-0">
        <Link
          to="/ecosystem"
          tabIndex={copy ? -1 : undefined}
          aria-label={`${cell.name} Excellence Cell`}
          className="flex h-[175px] w-[min(331px,78vw)] items-center justify-center overflow-hidden rounded-2xl bg-white border border-stone-200/80"
        >
          <img
            src={cell.src}
            alt={cell.name}
            width={1200}
            height={1200}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </Link>
      </li>
    ))}
  </ul>
);

/**
 * The 7 Excellence Cell images as a moving strip at the bottom of the home page hero.
 * It pauses on hover or keyboard focus, and stays still for visitors who turn animations off.
 * Each opens the Ecosystem page with the full profiles.
 */
export const CellCardsSection: React.FC = () => (
  <section id="excellence-cells" aria-labelledby="excellence-cells-title" className="py-5 sm:py-6 bg-white border-y border-[#e8e4dc] scroll-mt-20">
    <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
      <h2 id="excellence-cells-title" className="mb-4 text-center text-xs font-bold uppercase tracking-wider text-[#c48825]">
        Our 7 CII Industry–Academia Excellence Cells
      </h2>

      <div className="cell-marquee-viewport overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="cell-marquee flex w-max">
          <CellImageCards />
          <CellImageCards copy />
        </div>
      </div>
    </div>
  </section>
);
