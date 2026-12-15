import React, { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Lock, Pencil, Plus, Trash2, X } from 'lucide-react'
import { OWNER_PASSCODE, useOwnerMode } from '../hooks/useOwnerMode'
import { useSkills } from '../hooks/useSkills'
import DeleteConfirmModal from './projects/DeleteConfirmModal'
import SkillFormModal from './skills/SkillFormModal'

export default function Skills() {
  const { skills, addSkill, updateSkill, deleteSkill } = useSkills()
  const {
    isOwner,
    unlockPromptOpen,
    setUnlockPromptOpen,
    enableOwner,
    disableOwner,
  } = useOwnerMode()

  const [selectedId, setSelectedId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState(null)
  const [skillToDelete, setSkillToDelete] = useState(null)
  const [passcodeInput, setPasscodeInput] = useState('')
  const [passcodeError, setPasscodeError] = useState('')

  const tapCountRef = useRef(0)
  const tapTimerRef = useRef(null)

  const activeSkillId = selectedId || skills[0]?.id || null

  // Hidden 5-tap trigger on "02 / Core Stack" label for mobile/desktop owner access
  const handleSecretTap = () => {
    if (isOwner) return
    tapCountRef.current += 1
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current)

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0
      setPasscodeInput('')
      setPasscodeError('')
      setUnlockPromptOpen(true)
      return
    }

    tapTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0
    }, 1500)
  }

  const handlePasscodeSubmit = (e) => {
    e.preventDefault()
    if (passcodeInput.trim() === OWNER_PASSCODE) {
      setPasscodeError('')
      setPasscodeInput('')
      enableOwner()
    } else {
      setPasscodeError('Incorrect passcode.')
    }
  }

  const openAddModal = () => {
    setEditingSkill(null)
    setIsFormOpen(true)
  }

  const openEditModal = (skill, e) => {
    e.stopPropagation()
    setEditingSkill(skill)
    setIsFormOpen(true)
  }

  const handleSaveSkill = (skillData) => {
    if (editingSkill) {
      updateSkill(editingSkill.id, skillData)
      setSelectedId(editingSkill.id)
    } else {
      const created = addSkill(skillData)
      setSelectedId(created.id)
    }
    setIsFormOpen(false)
    setEditingSkill(null)
  }

  const handleConfirmDelete = () => {
    if (!skillToDelete) return
    deleteSkill(skillToDelete.id)
    if (selectedId === skillToDelete.id) {
      setSelectedId(null)
    }
    setSkillToDelete(null)
  }

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#171717]/12 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p
              onClick={handleSecretTap}
              className="font-mono-label cursor-default select-none text-xs tracking-[0.22em] text-[#B99276] uppercase"
            >
              02 / Core Stack
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#171717] sm:text-4xl">
              Technologies I{' '}
              <span className="font-serif-editorial italic font-normal text-[#B99276]">
                build with
              </span>
            </h2>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#77736F]">
              Focused on the essential foundations of the modern web — clean
              markup, expressive styling, interactive JavaScript, and React
              components.
            </p>
          </div>

          {isOwner && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#171717]/12 bg-[#F8F7F4] px-4 py-2 font-mono-label text-xs text-[#77736F]">
                {skills.length} {skills.length === 1 ? 'Skill' : 'Skills'}
              </span>

              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-all duration-300 hover:bg-[#B99276] hover:text-[#151515] hover:shadow-[0_12px_26px_rgba(185,146,118,0.28)]"
              >
                <Plus className="h-4 w-4" />
                <span>Add Skill</span>
              </button>

              <button
                type="button"
                onClick={disableOwner}
                title="Hide owner controls"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/15 bg-[#F8F7F4] px-4 py-2.5 text-xs font-medium text-[#77736F] transition-colors hover:border-[#171717] hover:text-[#171717]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Lock</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Interactive architectural stack list (no fake percentages) */}
        {skills.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#171717]/20 bg-[#F8F7F4]/85 px-6 py-12 text-center">
            <p className="text-base font-medium text-[#171717]">
              No technologies listed yet.
            </p>
            {isOwner && (
              <button
                type="button"
                onClick={openAddModal}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-colors hover:bg-[#B99276] hover:text-[#151515]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Your First Skill</span>
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#171717]/12 border-b border-[#171717]/12">
            <AnimatePresence initial={false}>
              {skills.map((skill, idx) => {
                const isActive = activeSkillId === skill.id
                const indexLabel = String(idx + 1).padStart(2, '0')
                return (
                  <motion.div
                    key={skill.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setSelectedId(skill.id)}
                    onClick={() => setSelectedId(skill.id)}
                    className={`group relative cursor-pointer px-2 py-7 transition-colors duration-300 sm:px-4 sm:py-8 ${
                      isActive
                        ? 'bg-[#171717]/[0.025]'
                        : 'hover:bg-[#171717]/[0.015]'
                    }`}
                  >
                    {/* Left bronze active bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 bottom-0 left-0 w-[2px] bg-[#B99276] transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
                      <div className="flex items-center gap-5 md:col-span-4">
                        <span className="font-mono-label text-xs text-[#77736F]">
                          {indexLabel}
                        </span>
                        <h3
                          className={`text-2xl font-semibold tracking-tight transition-colors duration-300 sm:text-3xl ${
                            isActive
                              ? 'text-[#171717]'
                              : 'text-[#171717]/75 group-hover:text-[#171717]'
                          }`}
                        >
                          {skill.name}
                        </h3>
                      </div>

                      <div className="md:col-span-3">
                        <span className="inline-flex rounded-full border border-[#171717]/12 bg-[#F8F7F4] px-3.5 py-1 font-mono-label text-[11px] tracking-wider text-[#77736F] uppercase">
                          {skill.category}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-4 md:col-span-5">
                        <p className="text-sm leading-relaxed text-[#77736F]">
                          {skill.focus}
                        </p>

                        <div className="flex shrink-0 items-center gap-1">
                          {isOwner && (
                            <>
                              <button
                                type="button"
                                onClick={(e) => openEditModal(skill, e)}
                                title={`Edit ${skill.name}`}
                                aria-label={`Edit ${skill.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#77736F] transition-colors hover:bg-[#B99276]/15 hover:text-[#171717]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setSkillToDelete(skill)
                                }}
                                title={`Delete ${skill.name}`}
                                aria-label={`Delete ${skill.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#77736F] transition-colors hover:bg-red-500/10 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                          <ArrowUpRight
                            className={`hidden h-4 w-4 transition-all duration-300 sm:block ${
                              isActive
                                ? 'translate-x-0.5 -translate-y-0.5 text-[#B99276]'
                                : 'text-[#77736F]/40'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Add / Edit Skill Modal (Owner only) */}
      {isOwner && (
        <SkillFormModal
          isOpen={isFormOpen}
          initialSkill={editingSkill}
          existingNames={skills.map((s) => s.name)}
          onClose={() => {
            setIsFormOpen(false)
            setEditingSkill(null)
          }}
          onSave={handleSaveSkill}
        />
      )}

      {/* Delete Skill Confirmation (Owner only) */}
      {isOwner && (
        <DeleteConfirmModal
          itemTitle={skillToDelete?.name}
          itemType="skill"
          onCancel={() => setSkillToDelete(null)}
          onConfirm={handleConfirmDelete}
        />
      )}

      {/* Hidden Owner Passcode Modal */}
      <AnimatePresence>
        {unlockPromptOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="owner-unlock-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUnlockPromptOpen(false)}
              className="absolute inset-0 bg-[#151515]/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative z-10 w-full max-w-sm rounded-3xl border border-[#171717]/15 bg-[#F8F7F4] p-6 shadow-[0_28px_70px_rgba(21,21,21,0.3)]"
            >
              <div className="flex items-center justify-between">
                <h3
                  id="owner-unlock-title"
                  className="text-lg font-semibold text-[#171717]"
                >
                  Owner Access
                </h3>
                <button
                  type="button"
                  onClick={() => setUnlockPromptOpen(false)}
                  aria-label="Close"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#77736F] hover:text-[#171717]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form onSubmit={handlePasscodeSubmit} className="mt-4 space-y-3">
                <input
                  type="password"
                  autoFocus
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter owner passcode"
                  className="w-full rounded-xl border border-[#171717]/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B99276]"
                />
                {passcodeError && (
                  <p className="text-xs text-red-700">{passcodeError}</p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#171717] py-2.5 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-colors hover:bg-[#B99276] hover:text-[#151515]"
                >
                  Unlock Controls
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
