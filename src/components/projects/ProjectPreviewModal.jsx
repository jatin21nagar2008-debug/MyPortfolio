import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Pencil, Trash2, X } from 'lucide-react'
import { GitHubIcon } from '../icons/BrandIcons'
import { normalizeExternalUrl } from '../../utils/image'

export default function ProjectPreviewModal({
  project,
  onClose,
  onEdit,
  onDelete,
}) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  const liveHref = project ? normalizeExternalUrl(project.liveUrl) : ''
  const githubHref = project ? normalizeExternalUrl(project.githubUrl) : ''

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#151515]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#171717]/15 bg-[#F8F7F4] shadow-[0_32px_80px_rgba(21,21,21,0.35)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/15 bg-[#F8F7F4]/90 text-[#171717] backdrop-blur-md transition-colors hover:border-[#B99276]"
            >
              <X className="h-4 w-4" />
            </button>

            {project.thumbnail ? (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE5DD]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="editorial-grid-bg flex aspect-[16/7] w-full items-center justify-center bg-[#EAE5DD]">
                <span className="font-serif-editorial text-5xl italic text-[#171717]/30">
                  {project.title.slice(0, 2).toUpperCase()}
                </span>
              </div>
            )}

            <div className="p-6 sm:p-8">
              <p className="font-mono-label text-[11px] tracking-[0.2em] text-[#B99276] uppercase">
                Project Preview
              </p>
              <h3
                id="preview-project-title"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[#77736F]">
                {project.description}
              </p>

              {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#171717]/12 bg-[#F1EEE8] px-3 py-1 font-mono-label text-xs text-[#171717]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#171717]/10 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {liveHref && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-colors hover:bg-[#B99276] hover:text-[#151515]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Visit Live Site</span>
                    </a>
                  )}
                  {githubHref && (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#171717] uppercase transition-colors hover:border-[#171717]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>View GitHub</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onEdit(project)
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/15 px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#B99276]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onDelete(project)
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-600/20 px-4 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
