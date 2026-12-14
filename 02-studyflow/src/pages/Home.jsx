import Footer from '../components/Footer'
import { useState, useEffect } from 'react'

import Navbar from '../components/Navbar'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import Statistics from '../components/Statistics'
import Filter from '../components/Filter'

import {
  getTasks,
  saveTasks
} from '../services/storageService'

function Home() {

  const [tasks, setTasks] = useState(getTasks)
  const [filter, setFilter] = useState('all')

  // LOCAL STORAGE
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  // CREATE
  const addTask = (newTask) => {
    setTasks((previousTasks) => [
      ...previousTasks,
      newTask
    ])
  }

  // UPDATE
  const updateTask = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    )
  }

  // DELETE
  const deleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    )
  }

  // FILTER
  const filteredTasks = tasks.filter((task) => {

    if (filter === 'completed') {
      return task.completed
    }

    if (filter === 'pending') {
      return !task.completed
    }

    return true
  })

  return (
    <>
      <Navbar />

      <main className="container py-5">

        <h2 className="fw-bold">
          My Dashboard
        </h2>

        <p className="text-muted mb-4">
          Organize your courses and academic tasks.
        </p>

        <Statistics tasks={tasks} />

        <TaskForm onAddTask={addTask} />

        <Filter
          filter={filter}
          onFilterChange={setFilter}
        />

        <TaskList
          tasks={filteredTasks}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
        />

      </main>
      
      <Footer />
    </>
  )
}

export default Home