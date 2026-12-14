'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useReveal } from '../utils/useReveal';

const ExperienceSection = () => {
  const reveal = useReveal('y', 32, 0.5);
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="relative z-10 mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-2xl font-bold sm:text-4xl">Work Experience</h2>
      <div className="space-y-5 sm:space-y-8">
        {[
          {
            company: 'Norientis',
            role: 'Founder · Aug 2026 - Present',
            technologies: 'Custom software · Websites · Workflow automation · Applied AI',
            description:
              'I founded Norientis to help local businesses replace manual, scattered processes with simple digital tools. I designed and built norientis.com and defined the offering: custom systems for clients, appointments, and inventory, plus websites, landing pages, workflow automation, and applied AI.',
          },
          {
            company: 'Reingenio',
            role: 'Software Developer · Jun 2025 - Present',
            technologies: 'Next.js · NestJS · React Native · MySQL · TypeORM · Zod · Jest',
            description:
              'I build and maintain full-stack features for APTO across its web, API, and mobile apps. I design REST endpoints, DTOs, services, and database models, integrated an LLM as OCR with responses validated by Zod, and write unit, integration, and end-to-end tests with Jest.',
          },
          {
            company: 'DIZENZ',
            role: 'Software Developer · Jan 2025 - Dec 2026',
            technologies: 'Next.js · TypeScript · Shadcn UI · PostgreSQL · Prisma · NestJS · Jest',
            description:
              'I developed web application features with reusable, accessible UI components, collaborated on internal projects and the company website (dizenz.com), and wrote Jest tests while applying NestJS architecture and best practices.',
          },
          {
            company: 'PCN - Programa Con Nosotros',
            role: 'Full-Stack Developer Collaborator · Nov 2024 - Present',
            technologies: 'Next.js · Prisma · PostgreSQL · Jest',
            description: 'I contribute features and Jest tests to the PCN community website.',
          },
          {
            company: 'Coop. Telefónica Sta. María Ltda.',
            role: 'Full-Stack Developer · May 2024 - Oct 2024',
            technologies: 'PostgreSQL · Express · React · Node.js · Expo · React Native',
            description:
              'I developed a web and mobile management system for claims and installations as part of university professional practice. I built responsive interfaces for multiple devices, aligned with accessibility guidelines.',
          },
          {
            company: 'Freelancing',
            role: 'Full-Stack Developer · Aug 2023 - Dec 2023',
            technologies: 'Django · JavaScript',
            description:
              'I developed a client registration system for a local gym, improving document management and reducing reliance on paper records.',
          },
          {
            company: 'Sovos',
            role: 'QA Intern · Jul 2022 - Jan 2023',
            technologies: 'Cypress · Jira · Zephyr',
            description:
              'I conducted manual testing and automated frontend tests with Cypress, working in an Agile team with Jira and Zephyr.',
          },
        ].map((exp, index) => (
          <motion.div
            key={index}
            className="mt-4"
            {...reveal}
            whileHover={reduce ? undefined : { x: 10 }}
          >
            <h3 className="text-md font-semibold sm:text-xl">{exp.company}</h3>
            <p className="mb-0 text-sm text-[#d6d6d6]">{exp.role}</p>
            <p className="mb-1 text-sm sm:text-base">
              <strong>Technologies:</strong> {exp.technologies}
            </p>
            <p className="text-xs sm:text-lg">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
