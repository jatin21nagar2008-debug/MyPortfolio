import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, ImagePlus, Plus, Sparkles, Upload, X } from 'lucide-react'
import { processImageFile } from '../../utils/image'
import ProjectCard from './ProjectCard'

const EMPTY_FORM = {
  title: '',
  description: '',
  thumbnail: '',
  techStack: [],
  liveUrl: '',
  githubUrl: '',
}

const SUGGESTED_TECH = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS']

function ProjectFormModalBody({ initialProject, onClose, onSave }) {
  const [form, setForm] = useState(() =>
    initialProject
      ? {
          title: initialProject.title || '',
          description: initialProject.description || '',
          thumbnail: initialProject.thumbnail || '',
          techStack: Array.isArray(initialProject.techStack)
            ? initialProject.techStack
            : [],
          liveUrl: initialProject.liveUrl || '',
          githubUrl: initialProject.githubUrl || '',
        }
      : EMPTY_FORM
  )
  const [techInput, setTechInput] = useState('')
  const [activeTab, setActiveTab] = useState('edit')
  const [error, setError] = useState('')
  const [uploadingImage, setUploadingImage] = useState(false)

  const isEditing = Boolean(initialProject)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const addTechTag = (rawValue) => {
    const tokens = rawValue
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
    if (tokens.length === 0) return

    setForm((prev) => {
      const existingLower = new Set(prev.techStack.map((t) => t.toLowerCase()))
      const uniqueNew = tokens.filter((t) => !existingLower.has(t.toLowerCase()))
      return {
        ...prev,
        techStack: [...prev.techStack, ...uniqueNew],
      }
    })
    setTechInput('')
  }

  const removeTechTag = (techToRemove) => {
    setForm((prev) => ({
      ...prev,
      techStack: prev.techStack.filter((t) => t !== techToRemove),
    }))
  }

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    setUploadingImage(true)
    try {
      const compressedDataUrl = await processImageFile(file)
      setForm((prev) => ({ ...prev, thumbnail: compressedDataUrl }))
    } catch (err) {
      setError(err.message || 'Could not process image file.')
    } finally {
      setUploadingImage(false)
      e.target.value = ''
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Please enter a project title.')
      setActiveTab('edit')
      return
    }
    if (!form.description.trim()) {
      setError('Please enter a short project description.')
      setActiveTab('edit')
      return
    }

    let finalTechStack = form.techStack
    if (techInput.trim()) {
      const pending = techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
      const existingLower = new Set(finalTechStack.map((t) => t.toLowerCase()))
      finalTechStack = [
        ...finalTechStack,
        ...pending.filter((t) => !existingLower.has(t.toLowerCase())),
      ]
    }

    onSave({
      ...form,
      techStack: finalTechStack,
    })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#151515]/70 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#171717]/15 bg-[#F8F7F4] shadow-[0_32px_80px_rgba(21,21,21,0.3)]"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/10 px-6 py-5">
          <div>
            <p className="font-mono-label text-[10px] tracking-[0.2em] text-[#B99276] uppercase">
              Project Manager
            </p>
            <h3
              id="project-modal-title"
              className="mt-0.5 text-xl font-semibold text-[#171717]"
            >
              {isEditing ? 'Edit Project' : 'Add New Project'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full border border-[#171717]/12 bg-[#F1EEE8] p-1">
              <button
                type="button"
                onClick={() => setActiveTab('edit')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === 'edit'
                    ? 'bg-[#171717] text-[#F8F7F4]'
                    : 'text-[#77736F] hover:text-[#171717]'
                }`}
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === 'preview'
                    ? 'bg-[#171717] text-[#F8F7F4]'
                    : 'text-[#77736F] hover:text-[#171717]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Preview</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/12 text-[#77736F] transition-colors hover:border-[#171717] hover:text-[#171717]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {error && (
              <div className="mb-5 rounded-2xl border border-red-600/25 bg-red-500/8 px-4 py-3 text-sm text-red-800">
                {error}
              </div>
            )}

            {activeTab === 'preview' ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-[#B99276]/30 bg-[#B99276]/10 px-4 py-3 text-xs text-[#171717]">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Sparkles className="h-4 w-4 text-[#B99276]" />
                    Live card preview — this is how your project will appear in
                    your portfolio.
                  </span>
                </div>
                <div className="mx-auto max-w-md">
                  <ProjectCard project={form} index={0} isPreview />
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="proj-title"
                    className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
                  >
                    Project Title <span className="text-[#B99276]">*</span>
                  </label>
                  <input
                    id="proj-title"
                    type="text"
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Enter your project title"
                    className="mt-2 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-3 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="proj-desc"
                    className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
                  >
                    Project Description{' '}
                    <span className="text-[#B99276]">*</span>
                  </label>
                  <textarea
                    id="proj-desc"
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Describe what you built, its purpose, and key features..."
                    className="mt-2 w-full resize-none rounded-xl border border-[#171717]/15 bg-white px-4 py-3 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="proj-thumb"
                      className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
                    >
                      Project Image / Thumbnail
                    </label>
                    {form.thumbnail && (
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, thumbnail: '' }))
                        }
                        className="text-xs font-medium text-[#77736F] hover:text-red-700"
                      >
                        Remove image
                      </button>
                    )}
                  </div>

                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <input
                      id="proj-thumb"
                      type="text"
                      value={
                        form.thumbnail.startsWith('data:') ? '' : form.thumbnail
                      }
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          thumbnail: e.target.value,
                        }))
                      }
                      placeholder={
                        form.thumbnail.startsWith('data:')
                          ? 'Uploaded local image attached'
                          : 'Paste image URL (https://...)'
                      }
                      className="rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276] sm:col-span-8"
                    />

                    <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#171717]/25 bg-[#F1EEE8] px-4 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#B99276] hover:bg-[#B99276]/12 sm:col-span-4">
                      <Upload className="h-3.5 w-3.5 text-[#B99276]" />
                      <span>
                        {uploadingImage ? 'Loading...' : 'Upload Image'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {form.thumbnail ? (
                    <div className="mt-3 overflow-hidden rounded-2xl border border-[#171717]/12 bg-[#EAE5DD]">
                      <img
                        src={form.thumbnail}
                        alt="Thumbnail preview"
                        className="h-36 w-full object-cover"
                      />
                    </div>
                  ) : (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#77736F]">
                      <ImagePlus className="h-3.5 w-3.5 text-[#B99276]" />
                      Paste an image link or upload a screenshot directly from
                      your device.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="proj-tech"
                    className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
                  >
                    Technology Stack
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input
                      id="proj-tech"
                      type="text"
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ',') {
                          e.preventDefault()
                          addTechTag(techInput)
                        }
                      }}
                      placeholder="Type a technology and press Enter (e.g. React)"
                      className="flex-1 rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
                    />
                    <button
                      type="button"
                      onClick={() => addTechTag(techInput)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#171717]/15 bg-[#F1EEE8] px-4 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#B99276]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 font-mono-label text-[10px] text-[#77736F] uppercase">
                      Quick add:
                    </span>
                    {SUGGESTED_TECH.map((tech) => {
                      const alreadyAdded = form.techStack.some(
                        (t) => t.toLowerCase() === tech.toLowerCase()
                      )
                      return (
                        <button
                          key={tech}
                          type="button"
                          disabled={alreadyAdded}
                          onClick={() => addTechTag(tech)}
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] transition-colors ${
                            alreadyAdded
                              ? 'border-[#B99276]/40 bg-[#B99276]/15 text-[#77736F] opacity-60'
                              : 'border-[#171717]/12 bg-white text-[#171717] hover:border-[#B99276]'
                          }`}
                        >
                          + {tech}
                        </button>
                      )
                    })}
                  </div>

                  {form.techStack.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {form.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3 py-1 text-xs font-medium text-[#F8F7F4]"
                        >
                          <span>{tech}</span>
                          <button
                            type="button"
                            onClick={() => removeTechTag(tech)}
                            aria-label={`Remove ${tech}`}
                            className="text-[#F8F7F4]/70 hover:text-[#B99276]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="proj-live"
                      className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
                    >
                      Live Website URL
                    </label>
                    <input
                      id="proj-live"
                      type="text"
                      value={form.liveUrl}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          liveUrl: e.target.value,
                        }))
                      }
                      placeholder="https://your-project.com"
                      className="mt-2 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="proj-github"
                      className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
                    >
                      GitHub Repository URL
                    </label>
                    <input
                      id="proj-github"
                      type="text"
                      value={form.githubUrl}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          githubUrl: e.target.value,
                        }))
                      }
                      placeholder="https://github.com/username/repo"
                      className="mt-2 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#171717]/10 bg-[#F1EEE8]/60 px-6 py-4">
            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) => (prev === 'edit' ? 'preview' : 'edit'))
              }
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717]"
            >
              <Eye className="h-3.5 w-3.5 text-[#B99276]" />
              <span>
                {activeTab === 'edit'
                  ? 'Preview Before Publishing'
                  : 'Back to Editor'}
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-xs font-semibold text-[#77736F] transition-colors hover:text-[#171717]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#171717] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-colors hover:bg-[#B99276] hover:text-[#151515]"
              >
                {isEditing ? 'Save Changes' : 'Publish Project'}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

export default function ProjectFormModal({
  isOpen,
  initialProject,
  onClose,
  onSave,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <ProjectFormModalBody
          key={initialProject ? initialProject.id : 'new-project'}
          initialProject={initialProject}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </AnimatePresence>
  )
}
