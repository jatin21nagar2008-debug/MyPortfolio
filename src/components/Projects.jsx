import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FolderPlus, Layers, Plus } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { useProjects } from '../hooks/useProjects'
import DeleteConfirmModal from './projects/DeleteConfirmModal'
import ProjectCard from './projects/ProjectCard'
import ProjectFormModal from './projects/ProjectFormModal'
import ProjectPreviewModal from './projects/ProjectPreviewModal'

export default function Projects() {
  const { projects, addProject, updateProject, deleteProject } = useProjects()

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [previewProject, setPreviewProject] = useState(null)
  const [projectToDelete, setProjectToDelete] = useState(null)

  const openAddModal = () => {
    setEditingProject(null)
    setIsFormOpen(true)
  }

  const openEditModal = (project) => {
    setEditingProject(project)
    setIsFormOpen(true)
  }

  const handleSaveProject = (projectData) => {
    if (editingProject) {
      updateProject(editingProject.id, projectData)
    } else {
      addProject(projectData)
    }
    setIsFormOpen(false)
    setEditingProject(null)
  }

  const handleConfirmDelete = () => {
    if (!projectToDelete) return
    deleteProject(projectToDelete.id)
    setProjectToDelete(null)
  }

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-[#171717]/10 bg-[#F1EEE8]/65 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header + Add Project CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#171717]/12 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] text-[#B99276] uppercase">
              03 / Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#171717] sm:text-4xl">
              Project{' '}
              <span className="font-serif-editorial italic font-normal text-[#B99276]">
                Showcase
              </span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#77736F]">
              {PROFILE.projectsSummaryNote} Add, preview, edit, and manage
              projects directly from this interface.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#171717]/12 bg-[#F8F7F4] px-4 py-2 font-mono-label text-xs text-[#77736F]">
              {projects.length} {projects.length === 1 ? 'Project' : 'Projects'}{' '}
              Published
            </span>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-all duration-300 hover:bg-[#B99276] hover:text-[#151515] hover:shadow-[0_12px_26px_rgba(185,146,118,0.28)]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Project</span>
            </button>
          </div>
        </motion.div>

        {/* Empty State vs Published Project Grid */}
        {projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="mt-12 rounded-3xl border border-dashed border-[#171717]/20 bg-[#F8F7F4]/85 px-6 py-16 text-center sm:px-12 sm:py-20"
          >
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B99276]/35 bg-[#B99276]/12 text-[#B99276]">
              <Layers className="h-6 w-6" />
            </div>

            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#171717]">
              Ready for Your Projects
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#77736F] sm:text-base">
              No projects are published yet. Click{' '}
              <span className="font-semibold text-[#171717]">Add Project</span>{' '}
              to add your ~9 developed projects with thumbnails, tech stack
              tags, live links, and GitHub repositories — everything saves
              automatically in your browser.
            </p>

            <button
              type="button"
              onClick={openAddModal}
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#171717] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#F8F7F4] uppercase transition-all duration-300 hover:bg-[#B99276] hover:text-[#151515]"
            >
              <FolderPlus className="h-4 w-4" />
              <span>Add Your First Project</span>
            </button>
          </motion.div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onPreview={setPreviewProject}
                  onEdit={openEditModal}
                  onDelete={setProjectToDelete}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Add / Edit / Pre-publish Preview Modal */}
      <ProjectFormModal
        isOpen={isFormOpen}
        initialProject={editingProject}
        onClose={() => {
          setIsFormOpen(false)
          setEditingProject(null)
        }}
        onSave={handleSaveProject}
      />

      {/* Full Project Preview Modal */}
      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
        onEdit={openEditModal}
        onDelete={setProjectToDelete}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        project={projectToDelete}
        onCancel={() => setProjectToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  )
}
