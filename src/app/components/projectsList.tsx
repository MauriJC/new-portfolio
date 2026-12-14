'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ImageLightbox from './imageLightbox';
import { useDialog } from '../utils/useDialog';
import { useReveal } from '../utils/useReveal';

type Project = {
  id: number;
  name: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  repoLink: string;
  videoUrl: string;
  imagesUrls: string[];
};

export default function ProjectList({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const handleClose = useCallback(() => setSelectedProject(null), []);
  const dialogRef = useDialog(selectedProject !== null, handleClose);
  const reveal = useReveal('y', 32, 0.5);
  const reduce = useReducedMotion();

  const mid = Math.ceil(projects.length / 2);
  const firstHalf = projects.slice(0, mid);
  const secondHalf = projects.slice(mid);
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const handleNext = useCallback(() => {
    if (!selectedProject) return;
    setCurrentImage((prev) => (prev === selectedProject.imagesUrls.length - 1 ? 0 : prev + 1));
  }, [selectedProject]);

  const handlePrev = useCallback(() => {
    if (!selectedProject) return;
    setCurrentImage((prev) => (prev === 0 ? selectedProject.imagesUrls.length - 1 : prev - 1));
  }, [selectedProject]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setCurrentImage(0);
    setLightboxOpen(false);
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  const renderProjects = (projectsList: Project[]) => {
    return projectsList.map((project) => (
      <motion.li key={project.id} className="border-b" {...reveal} whileHover={reduce ? undefined : { x: 10 }}>
        <button
          type="button"
          className="w-full min-h-11 cursor-pointer px-2 py-3 text-left"
          onClick={() => setSelectedProject(project)}
        >
          {project.name}
        </button>
      </motion.li>
    ));
  };

  return (
    <>
      <div className="flex w-full flex-col gap-2 px-4 font-[neue-medium] text-[clamp(1.25rem,3vw,2.25rem)] md:flex-row md:justify-between md:px-6">
        <ul className="flex w-full flex-col md:w-[48%] md:justify-around">{renderProjects(firstHalf)}</ul>
        <ul className="flex w-full flex-col md:w-[48%] md:justify-around">{renderProjects(secondHalf)}</ul>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                className="bg-opacity-50 fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-sm"
                initial={{ opacity: reduce ? 1 : 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
              >
                <motion.div
                  ref={dialogRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-dialog-title"
                  tabIndex={-1}
                  className="flex max-h-[min(90svh,40rem)] w-full max-w-lg flex-col overflow-hidden rounded-lg border border-[rgba(245,238,230,0.5)] bg-[rgba(0,0,0,0.1)] shadow-lg backdrop-blur-xl"
                  initial={{ scale: reduce ? 1 : 0.8 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: reduce ? 1 : 0.8 }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="overflow-y-auto p-6">
                  <h2 id="project-dialog-title" className="mb-4 text-2xl font-bold">
                    {selectedProject.name}
                  </h2>
                  <div className="relative mb-4 h-48 w-full">
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Enlarge image ${currentImage + 1} of ${selectedProject.imagesUrls.length}`}
                      className="block h-full w-full cursor-zoom-in border-0 bg-transparent p-0"
                    >
                      <motion.img
                        key={selectedProject.imagesUrls[currentImage]}
                        src={selectedProject.imagesUrls[currentImage]}
                        alt={`${selectedProject.name}, image ${currentImage + 1} of ${selectedProject.imagesUrls.length}`}
                        className="h-full w-full rounded object-cover"
                        initial={{ opacity: reduce ? 1 : 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: reduce ? 0 : 0.5 }}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute top-1/2 left-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded bg-black/30 text-white"
                    >
                      <ChevronLeft aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute top-1/2 right-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded bg-black/30 text-white"
                    >
                      <ChevronRight aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mb-4">{selectedProject.description}</p>
                  <p>Technologies applied:</p>
                  <div className="mt-2 mb-2 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[rgba(245,238,230,0.5)] bg-transparent px-2 py-1 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {selectedProject.id === 5 ? (
                    <p>
                      Want to see the website?{' '}
                      <a
                        href={selectedProject.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        Click here!
                      </a>
                    </p>
                  ) : (
                    <p>
                      Want to see the code?{' '}
                      <a
                        href={selectedProject.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        Repo here!
                      </a>
                    </p>
                  )}

                  </div>
                  <div className="shrink-0 border-t border-[rgba(245,238,230,0.5)] px-6 py-3">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="min-h-11 rounded border border-[rgba(245,238,230,0.5)] bg-transparent px-4 py-2 text-white hover:bg-[rgba(245,238,230,0.5)]"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
      {mounted && selectedProject && (
        <ImageLightbox
          open={lightboxOpen}
          images={selectedProject.imagesUrls}
          index={currentImage}
          label={selectedProject.name}
          onClose={() => setLightboxOpen(false)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </>
  );
}
