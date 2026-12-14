'use client';

import { useEffect, useRef, useState } from 'react';
import { scrollToId } from '../utils/scrollToId';
import { useActiveSection } from '../utils/useActiveSection';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const SECTIONS = ['about', 'projects', 'experience', 'contact'] as const;

function SectionLinks({
  selected,
  onSelect,
  className,
  id,
}: {
  selected: string;
  onSelect: (id: string) => void;
  className: string;
  id?: string;
}) {
  return (
    <div id={id} className={className}>
      {SECTIONS.map((item) => (
        <a
          key={item}
          href={`#${item}`}
          onClick={(event) => {
            event.preventDefault();
            onSelect(item);
          }}
          className={`inline-flex min-h-11 cursor-pointer items-center font-[tusker] ${selected === item ? 'line-through' : ''}`}
          aria-current={selected === item ? 'true' : undefined}
        >
          {item}
          <span aria-hidden="true">-</span>
        </a>
      ))}
    </div>
  );
}

const NavBar = () => {
  const selected = useActiveSection(SECTIONS);
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const handleClick = (id: string) => {
    scrollToId(id, -80);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <motion.nav
      ref={navRef}
      className="fixed top-0 left-0 z-50 w-full border-b border-[rgba(245,238,230,0.5)] bg-transparent px-4 py-2 backdrop-blur-sm md:px-6 md:py-4"
      initial={reduce ? false : { y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: reduce ? 0 : 0.5 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <a
            href="#about"
            className="font-[neue-medium] text-xl"
            onClick={(event) => {
              event.preventDefault();
              handleClick('about');
            }}
          >
            MAURICIO CHAILE
          </a>
          <span className="ml-4 hidden font-[neue-medium] sm:inline">FULLSTACK DEVELOPER</span>
        </div>

        <button
          className="grid h-11 w-11 place-items-center text-white md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="site-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <SectionLinks
          selected={selected}
          onSelect={handleClick}
          className="hidden gap-2 text-lg md:flex"
        />
      </div>

      {isOpen && (
        <SectionLinks
          id="site-menu"
          selected={selected}
          onSelect={handleClick}
          className="mt-2 flex flex-col items-end gap-1 text-lg md:hidden"
        />
      )}
    </motion.nav>
  );
};

export default NavBar;
