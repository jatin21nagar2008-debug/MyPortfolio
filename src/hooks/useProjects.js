import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'jatin_nagar_portfolio_projects_v1'

function loadStoredProjects() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/**
 * Persists portfolio projects in localStorage.
 * Starts empty ([]) so only user-added projects appear.
 */
export function useProjects() {
  const [projects, setProjects] = useState(loadStoredProjects)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [projects])

  const addProject = useCallback((projectInput) => {
    const now = new Date().toISOString()
    const newProject = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: projectInput.title.trim(),
      description: projectInput.description.trim(),
      thumbnail: projectInput.thumbnail.trim(),
      techStack: projectInput.techStack,
      liveUrl: projectInput.liveUrl.trim(),
      githubUrl: projectInput.githubUrl.trim(),
      createdAt: now,
      updatedAt: now,
    }
    setProjects((prev) => [newProject, ...prev])
    return newProject
  }, [])

  const updateProject = useCallback((id, projectInput) => {
    const now = new Date().toISOString()
    setProjects((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              title: projectInput.title.trim(),
              description: projectInput.description.trim(),
              thumbnail: projectInput.thumbnail.trim(),
              techStack: projectInput.techStack,
              liveUrl: projectInput.liveUrl.trim(),
              githubUrl: projectInput.githubUrl.trim(),
              updatedAt: now,
            }
          : item
      )
    )
  }, [])

  const deleteProject = useCallback((id) => {
    setProjects((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return {
    projects,
    addProject,
    updateProject,
    deleteProject,
  }
}
