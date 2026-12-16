import { useEffect, useState } from 'react'
import {
  MAX_TITLE_LENGTH,
  clearDone,
  countRemaining,
  createTask,
  filterTasks,
  removeTask,
  toggleTask,
} from './lib/todo'
import { loadTasks, saveTasks } from './lib/storage'
import './App.css'

const FILTER_LABELS = [
  ['all', 'Tất cả'],
  ['active', 'Chưa xong'],
  ['done', 'Đã xong'],
]

export default function App() {
  // Đọc dữ liệu đã lưu một lần khi mở trang (F6)
  const [tasks, setTasks] = useState(() => loadTasks())
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  // Mỗi lần danh sách đổi thì lưu lại (F6)
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function handleAdd(event) {
    event.preventDefault()
    try {
      const task = createTask(title) // F1: ném lỗi nếu tên sai quy tắc
      setTasks((prev) => [...prev, task])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  function handleToggle(id) {
    setTasks((prev) => toggleTask(prev, id))
  }

  function handleRemove(id) {
    setTasks((prev) => removeTask(prev, id))
  }

  function handleClearDone() {
    setTasks((prev) => clearDone(prev))
  }

  const visible = filterTasks(tasks, filter)
  const doneCount = tasks.length - countRemaining(tasks)

  return (
    <main className="app">
      <h1>Việc cần làm hôm nay</h1>

      <form className="add-form" onSubmit={handleAdd} noValidate>
        <label htmlFor="task-title">Tên công việc</label>
        <div className="add-row">
          <input
            id="task-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? 'task-counter task-error' : 'task-counter'}
            autoComplete="off"
          />
          <button type="submit">Thêm</button>
        </div>
        <p
          id="task-counter"
          className={`counter${title.trim().length > MAX_TITLE_LENGTH ? ' over' : ''}`}
        >
          {title.trim().length}/{MAX_TITLE_LENGTH} ký tự
        </p>
        {error && (
          <p id="task-error" className="error" role="alert">
            {error}
          </p>
        )}
      </form>

      <div className="filters" role="group" aria-label="Lọc công việc">
        {FILTER_LABELS.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="task-list">
        {visible.map((task) => (
          <li key={task.id} className={task.done ? 'done' : undefined}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
              />
              <span>{task.title}</span>
            </label>
            <button type="button" className="remove" onClick={() => handleRemove(task.id)}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="empty">Không có công việc nào.</p>}

      <div className="footer">
        <p className="remaining">Còn {countRemaining(tasks)} việc</p>
        {doneCount > 0 && (
          <button type="button" className="clear-done" onClick={handleClearDone}>
            Xóa việc đã xong
          </button>
        )}
      </div>
    </main>
  )
}
