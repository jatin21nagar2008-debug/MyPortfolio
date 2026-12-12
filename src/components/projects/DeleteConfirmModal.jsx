import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'

/**
 * Reusable confirmation modal for deleting projects or skills.
 */
export default function DeleteConfirmModal({
  project,
  itemTitle,
  itemType = 'project',
  onCancel,
  onConfirm,
}) {
  const targetName = itemTitle || project?.title || ''
  const isOpen = Boolean(targetName)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onCancel])

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-[#151515]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#171717]/15 bg-[#F8F7F4] p-6 shadow-[0_28px_70px_rgba(21,21,21,0.3)] sm:p-7"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/10 text-red-700">
              <AlertTriangle className="h-5 w-5" />
            </div>

            <h3
              id="delete-confirm-title"
              className="mt-4 text-xl font-semibold text-[#171717]"
            >
              Delete &ldquo;{targetName}&rdquo;?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#77736F]">
              This will permanently remove the {itemType} from your portfolio
              and local storage. This action cannot be undone.
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-full border border-[#171717]/15 px-5 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#171717]/5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="rounded-full bg-red-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-red-800"
              >
                Yes, Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
