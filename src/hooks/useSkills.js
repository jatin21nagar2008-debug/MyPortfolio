import { useCallback, useEffect, useState } from 'react'
import { PROFILE } from '../data/profile'

const STORAGE_KEY = 'jatin_nagar_portfolio_skills_v1'

function createInitialSkills() {
  return PROFILE.skills.map((skill) => ({
    id: `core_${skill.name.toLowerCase()}`,
    name: skill.name,
    category: skill.category,
    focus: skill.focus,
  }))
}

function loadStoredSkills() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialSkills()
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : createInitialSkills()
  } catch {
    return createInitialSkills()
  }
}

/**
 * Persists technologies/skills in localStorage, seeded with Jatin's core stack.
 */
export function useSkills() {
  const [skills, setSkills] = useState(loadStoredSkills)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(skills))
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [skills])

  const addSkill = useCallback((skillInput) => {
    const newSkill = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `skill_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: skillInput.name.trim(),
      category: skillInput.category.trim() || 'Technology',
      focus:
        skillInput.focus.trim() ||
        'Applied in building responsive, modern web interfaces.',
    }
    setSkills((prev) => [...prev, newSkill])
    return newSkill
  }, [])

  const updateSkill = useCallback((id, skillInput) => {
    setSkills((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: skillInput.name.trim(),
              category: skillInput.category.trim() || 'Technology',
              focus:
                skillInput.focus.trim() ||
                'Applied in building responsive, modern web interfaces.',
            }
          : item
      )
    )
  }, [])

  const deleteSkill = useCallback((id) => {
    setSkills((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return {
    skills,
    addSkill,
    updateSkill,
    deleteSkill,
  }
}
