
import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = `${import.meta.env.VITE_API_URL}/tasks`

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load tasks from MongoDB
  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    try {
      setError('')
      const response = await axios.get(API_URL)
      setTasks(response.data)
    } catch (err) {
      console.error(err)
      setError('Unable to load tasks. Please check your backend.')
    } finally {
      setLoading(false)
    }
  }

  // Add task
  async function addTask(e) {
    e.preventDefault()

    if (!newTask.trim()) return

    try {
      const response = await axios.post(API_URL, {
        title: newTask.trim()
      })

      setTasks(previous => [response.data, ...previous])
      setNewTask('')
      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to add task. Please try again.')
    }
  }

  // Complete or uncomplete task
  async function toggleTask(id, completed) {
    try {
      const response = await axios.patch(`${API_URL}/${id}`, {
        completed: !completed
      })

      setTasks(previous =>
        previous.map(task =>
          task._id === id ? response.data : task
        )
      )

      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to update task.')
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      await axios.delete(`${API_URL}/${id}`)

      setTasks(previous =>
        previous.filter(task => task._id !== id)
      )

      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to delete task.')
    }
  }

  const completed = tasks.filter(task => task.completed).length
  const pending = tasks.length - completed

  const progress = tasks.length === 0
    ? 0
    : Math.round((completed / tasks.length) * 100)

  function formatTime(date) {
    if (!date) return ''

    return new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>taskflow<span className="brand-dot">.</span></span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          <a className="nav-item active" href="#overview">
            <span>◫</span> Overview
          </a>
          <a className="nav-item" href="#tasks">
            <span>▤</span> My Tasks
          </a>
          <a className="nav-item" href="#calendar">
            <span>▦</span> Calendar
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="workspace-label">PREFERENCES</div>
          <a className="nav-item" href="#settings">
            <span>⚙</span> Settings
          </a>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>My Workspace</strong>
              <small>Personal account</small>
            </div>
            <span className="profile-more">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Overview
          </div>
          <div className="topbar-right">
            <span className="date-label">Your personal space</span>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <section className="welcome-section" id="overview">
          <div>
            <p className="eyebrow">YOUR PRODUCTIVITY SPACE</p>
            <h1>Make everyday <em>count.</em></h1>
            <p className="welcome-description">
              A little progress each day adds up to big results.
            </p>
          </div>
          <div className="welcome-decoration">✳</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total tasks</span>
              <span className="stat-icon">▤</span>
            </div>
            <h2>{tasks.length.toString().padStart(2, '0')}</h2>
            <p>Tasks in your workspace</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <span className="stat-icon green">✓</span>
            </div>
            <h2>{completed.toString().padStart(2, '0')}</h2>
            <p>You're making progress!</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h2>{pending.toString().padStart(2, '0')}</h2>
            <p>Still waiting for you</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="tasks-panel" id="tasks">
            <div className="section-heading">
              <div>
                <p className="eyebrow">STAY ON TRACK</p>
                <h2>Today's tasks</h2>
              </div>
              <span className="filter-button">All tasks</span>
            </div>

            <form className="task-input" onSubmit={addTask}>
              <input
                type="text"
                placeholder="What needs to be done?"
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
              />
              <button type="submit" disabled={!newTask.trim()}>
                + Add Task
              </button>
            </form>

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <div className="task-list">
              {loading ? (
                <p className="empty-message">Loading your tasks...</p>
              ) : tasks.length === 0 ? (
                <p className="empty-message">
                  No tasks yet. Add your first task!
                </p>
              ) : (
                tasks.map(task => (
                  <div className="task-row" key={task._id}>
                    <button
                      type="button"
                      className={`task-check ${task.completed ? 'checked' : ''}`}
                      onClick={() =>
                        toggleTask(task._id, task.completed)
                      }
                      aria-label="Toggle task completion"
                    >
                      {task.completed ? '✓' : ''}
                    </button>

                    <div className="task-details">
                      <strong className={task.completed ? 'task-completed' : ''}>
                        {task.title}
                      </strong>
                      <span>{formatTime(task.createdAt)}</span>
                    </div>

                    <span className="category personal">
                      Personal
                    </span>

                    <button
                      type="button"
                      className="delete-task"
                      onClick={() => deleteTask(task._id)}
                      aria-label="Delete task"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="progress-panel">
            <p className="eyebrow">YOUR DAILY SUMMARY</p>
            <h2>Daily progress</h2>

            <div
              className="progress-circle"
              style={{
                background: `conic-gradient(#507b59 0% ${progress}%, #eaf0e8 ${progress}% 100%)`
              }}
            >
              <div className="progress-inner">
                <strong>{progress}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <p className="progress-message">
              {progress === 100
                ? 'Amazing! All your tasks are completed.'
                : 'Keep going! Every small step counts.'}
            </p>

            <div className="progress-divider"></div>

            <div className="progress-stat">
              <span>Completed tasks</span>
              <strong>{completed}</strong>
            </div>

            <div className="progress-stat">
              <span>Remaining tasks</span>
              <strong>{pending}</strong>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>Made for a more focused day.</span>
          <span>TaskFlow © 2026</span>
        </footer>
      </main>
    </div>
  )
}

export default App
