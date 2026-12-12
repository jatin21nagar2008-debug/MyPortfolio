import React from 'react'
import { motion } from 'framer-motion'
import { Eye, ExternalLink, Pencil, Trash2 } from 'lucide-react'
import { GitHubIcon } from '../icons/BrandIcons'
import { normalizeExternalUrl } from '../../utils/image'

/**
 * Editorial project card shared between the live portfolio grid
 * and the pre-publish preview tab inside ProjectFormModal.
 */
export default function ProjectCard({
  project,
  index = 0,
  isPreview = false,
  onPreview,
  onEdit,
  onDelete,
}) {
  const liveHref = normalizeExternalUrl(project.liveUrl)
  const githubHref = normalizeExternalUrl(project.githubUrl)

  return (
    <motion.article
      layout={!isPreview}
      initial={isPreview ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#171717]/12 bg-[#F8F7F4] transition-all duration-400 hover:border-[#B99276]/60 hover:shadow-[0_24px_48px_rgba(23,23,23,0.08)]"
    >
      {/* Thumbnail area */}
      <div
        onClick={!isPreview && onPreview ? () => onPreview(project) : undefined}
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#EAE5DD] ${
          !isPreview && onPreview ? 'cursor-pointer' : ''
        }`}
      >
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title || 'Project thumbnail'}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="editorial-grid-bg flex h-full w-full flex-col items-center justify-center px-6 text-center">
            <span className="font-serif-editorial text-3xl italic text-[#171717]/35">
              {project.title ? project.title.slice(0, 2).toUpperCase() : 'JN.'}
            </span>
            <span className="mt-1 font-mono-label text-[10px] tracking-[0.2em] text-[#77736F] uppercase">
              No Thumbnail Added
            </span>
          </div>
        )}

        {/* Index badge */}
        <span className="absolute top-3.5 left-3.5 rounded-full border border-[#F8F7F4]/25 bg-[#151515]/80 px-3 py-1 font-mono-label text-[10px] tracking-widest text-[#F8F7F4] backdrop-blur-md">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-[#171717]">
            {project.title || 'Untitled Project'}
          </h3>
        </div>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#77736F]">
          {project.description || 'Project description will appear here.'}
        </p>

        {/* Tech stack pills */}
        {Array.isArray(project.techStack) && project.techStack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#171717]/10 bg-[#F1EEE8] px-2.5 py-0.5 font-mono-label text-[11px] text-[#171717]/80"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Footer links + management controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#171717]/10 pt-4">
          <div className="flex items-center gap-3">
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => isPreview && e.preventDefault()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] transition-colors hover:text-[#B99276]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live</span>
              </a>
            )}
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => isPreview && e.preventDefault()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#77736F] transition-colors hover:text-[#171717]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {!liveHref && !githubHref && (
              <span className="font-mono-label text-[11px] text-[#77736F]/75">
                Links not added
              </span>
            )}
          </div>

          {!isPreview && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onPreview?.(project)}
                title="Preview project"
                aria-label={`Preview ${project.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#77736F] transition-colors hover:bg-[#171717]/6 hover:text-[#171717]"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onEdit?.(project)}
                title="Edit project"
                aria-label={`Edit ${project.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#77736F] transition-colors hover:bg-[#B99276]/15 hover:text-[#171717]"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDelete?.(project)}
                title="Delete project"
                aria-label={`Delete ${project.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#77736F] transition-colors hover:bg-red-500/10 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
