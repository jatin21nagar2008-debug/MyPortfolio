import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'

const EMPTY_SKILL = {
  name: '',
  category: '',
  focus: '',
}

function SkillFormModalBody({
  initialSkill,
  existingNames,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(() =>
    initialSkill
      ? {
          name: initialSkill.name || '',
          category: initialSkill.category || '',
          focus: initialSkill.focus || '',
        }
      : EMPTY_SKILL
  )
  const [error, setError] = useState('')

  const isEditing = Boolean(initialSkill)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedName = form.name.trim()
    if (!trimmedName) {
      setError('Please enter a skill or technology name.')
      return
    }

    const duplicate = existingNames.some(
      (existing) =>
        existing.toLowerCase() === trimmedName.toLowerCase() &&
        (!initialSkill ||
          existing.toLowerCase() !== initialSkill.name.toLowerCase())
    )
    if (duplicate) {
      setError(`"${trimmedName}" is already in your technologies list.`)
      return
    }

    onSave(form)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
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
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.97 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#171717]/15 bg-[#F8F7F4] shadow-[0_32px_80px_rgba(21,21,21,0.3)]"
      >
        <div className="flex items-center justify-between border-b border-[#171717]/10 px-6 py-5">
          <div>
            <p className="font-mono-label text-[10px] tracking-[0.2em] text-[#B99276] uppercase">
              Tech Stack Manager
            </p>
            <h3
              id="skill-modal-title"
              className="mt-0.5 text-xl font-semibold text-[#171717]"
            >
              {isEditing ? 'Edit Technology' : 'Add New Skill'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/12 text-[#77736F] transition-colors hover:border-[#171717] hover:text-[#171717]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-2xl border border-red-600/25 bg-red-500/8 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="skill-name"
              className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
            >
              Skill / Technology Name <span className="text-[#B99276]">*</span>
            </label>
            <input
              id="skill-name"
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="e.g. Tailwind CSS, Git, TypeScript"
              className="mt-2 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-3 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
            />
          </div>

          <div>
            <label
              htmlFor="skill-category"
              className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
            >
              Category Label
            </label>
            <input
              id="skill-category"
              type="text"
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value }))
              }
              placeholder="e.g. Styling, Tools, Backend Basics (optional)"
              className="mt-2 w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-3 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
            />
          </div>

          <div>
            <label
              htmlFor="skill-focus"
              className="block text-xs font-semibold tracking-wider text-[#171717] uppercase"
            >
              What You Build With It
            </label>
            <textarea
              id="skill-focus"
              rows={2}
              value={form.focus}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, focus: e.target.value }))
              }
              placeholder="Short note on how you use this technology (optional)"
              className="mt-2 w-full resize-none rounded-xl border border-[#171717]/15 bg-white px-4 py-3 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#77736F]/60 focus:border-[#B99276]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#171717]/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-semibold text-[#77736F] transition-colors hover:text-[#171717]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-colors hover:bg-[#B99276] hover:text-[#151515]"
            >
              {!isEditing && <Plus className="h-3.5 w-3.5" />}
              <span>{isEditing ? 'Save Skill' : 'Add Skill'}</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

export default function SkillFormModal({
  isOpen,
  initialSkill,
  existingNames,
  onClose,
  onSave,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <SkillFormModalBody
          key={initialSkill ? initialSkill.id : 'new-skill'}
          initialSkill={initialSkill}
          existingNames={existingNames}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </AnimatePresence>
  )
}
