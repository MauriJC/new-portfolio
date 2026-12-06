'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { DownloadLogo, EmailLogo, GitHubLogo, LinkedInLogo } from './ui/logos';
import { useReveal } from '../utils/useReveal';

const ContactSection = () => {
  const reveal = useReveal('y', 30, 0.5);

  return (
    <section
      id="contact"
      className="bg-transparent-to-b relative z-30 flex min-h-svh items-center justify-center px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-xl text-center">
        <h2 className="mb-10 text-center text-6xl font-bold">Contact</h2>
        <motion.p {...reveal} className="mb-4 text-4xl font-bold">
          Let&apos;s Work Together
        </motion.p>

        <motion.p
          {...reveal}
          transition={{ ...reveal.transition, delay: reveal.initial === false ? 0 : 0.2 }}
          className="mb-8"
        >
          I&apos;m currently open to work opportunities — whether it&apos;s a full-time role,
          freelance collaboration or just a chat about tech.
        </motion.p>

        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: reveal.initial === false ? 0 : 0.4 }}
          className="flex flex-col items-center justify-around gap-6 sm:flex-row"
        >
          <a
            href="mailto:xaviermauricio33@gmail.com"
            className="flex flex-col items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold transition hover:scale-105 hover:bg-[#ffffff4d]"
            aria-label="Send me an email"
          >
            Email me
            <EmailLogo className="h-10 transition hover:scale-115" />
          </a>

          <Link
            href="/CV Chaile Mauricio Javier - Developer.pdf"
            className="flex flex-col items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold transition hover:scale-105 hover:bg-[#ffffff4d]"
            target="_blank"
            aria-label="Download my CV"
          >
            Download CV
            <DownloadLogo className="h-10" />
          </Link>

          <a
            href="https://www.linkedin.com/in/mauriciojavierchaile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold transition hover:scale-105 hover:bg-[#ffffff4d]"
            aria-label="Visit my LinkedIn profile"
          >
            LinkedIn
            <LinkedInLogo className="h-10 transition hover:scale-115"></LinkedInLogo>
          </a>

          <a
            href="https://github.com/MauriJC"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold transition hover:scale-105 hover:bg-[#ffffff4d]"
            aria-label="Visit my GitHub profile"
          >
            GitHub
            <GitHubLogo className="h-10 transition hover:scale-115"></GitHubLogo>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
