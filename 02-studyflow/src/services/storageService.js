const STORAGE_KEY = 'studyflow_tasks'

export const getTasks = () => {
  try {
    const tasks = localStorage.getItem(STORAGE_KEY)
    const parsed = tasks ? JSON.parse(tasks) : []

    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.error('Error loading tasks:', error)
    return []
  }
}

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(tasks)
    )
  } catch (error) {
    console.error('Error saving tasks:', error)
  }
}