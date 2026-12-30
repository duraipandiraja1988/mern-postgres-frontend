import { useEffect, useState } from 'react';
import { api } from './api.js';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('Demo@123');
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [error, setError] = useState('');

  async function loadTasks() {
    try {
      setTasks(await api.getTasks());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (user) loadTasks();
  }, [user]);

  async function handleLogin(event) {
    event.preventDefault();
    setError('');
    try {
      const data = await api.login(email, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setTasks([]);
  }

  async function handleAddTask(event) {
    event.preventDefault();
    if (!newTask.trim()) return;
    const task = await api.createTask(newTask.trim());
    setTasks((prev) => [task, ...prev]);
    setNewTask('');
  }

  async function handleToggle(task) {
    const updated = await api.updateTask(task.id, { completed: !task.completed });
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  }

  async function handleDelete(id) {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  if (!user) {
    return (
      <main className="container">
        <h1>Task Manager</h1>
        <form className="card" onSubmit={handleLogin}>
          <h2>Login</h2>
          {error && <p className="error" data-testid="login-error">{error}</p>}
          <label>
            Email
            <input data-testid="login-email" type="email" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Password
            <input data-testid="login-password" type="password" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <button data-testid="login-button" type="submit">Login</button>
        </form>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Task Manager</h1>
        <div>
          <span data-testid="user-email">{user.email}</span>
          <button data-testid="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>
      {error && <p className="error">{error}</p>}
      <form className="card row" onSubmit={handleAddTask}>
        <input data-testid="new-task-input" placeholder="Enter a new task"
          value={newTask} onChange={(e) => setNewTask(e.target.value)} />
        <button data-testid="add-task-button" type="submit">Add Task</button>
      </form>
      <ul className="task-list" data-testid="task-list">
        {tasks.map((task) => (
          <li key={task.id} data-testid="task-item" className={task.completed ? 'done' : ''}>
            <label>
              <input data-testid="task-checkbox" type="checkbox"
                checked={task.completed} onChange={() => handleToggle(task)} />
              <span data-testid="task-title">{task.title}</span>
            </label>
            <button data-testid="delete-task-button" onClick={() => handleDelete(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p data-testid="empty-message">No tasks yet. Add your first task.</p>}
    </main>
  );
}
