import { useState, useEffect } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="wrap">
      <header className="card">
        <h1>Vite + React</h1>
        <p>Production-ready starter with blazing-fast dev server.</p>
      </header>

      <main className="grid">
        <section className="card">
          <h2>Counter</h2>
          <div className="counter">
            <button onClick={() => setCount(c => c - 1)}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(c => c + 1)}>+</button>
          </div>
        </section>
        <section className="card">
          <h2>Live Clock</h2>
          <p>{time}</p>
        </section>
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} Vite React Starter</small>
      </footer>
    </div>
  )
}
