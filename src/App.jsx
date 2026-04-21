import { useState } from 'react'
import TodoItem from './components/TodoItem'
import ProgressRing from './components/ProgressRing'
import './App.css'
import './styles/card.css'
import './styles/input.css'
import './styles/filters.css'
import './styles/list.css'

function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Criar projeto com Vite', concluida: false },
  ])
  const [input, setInput] = useState('')
  const [filtro, setFiltro] = useState('todas')

  function adicionarTarefa() {
    if (!input.trim()) return
    setTarefas(prev => [
      { id: Date.now(), texto: input.trim(), concluida: false },
      ...prev,
    ])
    setInput('')
  }

  function removerTarefa(id) {
    setTarefas(prev => prev.filter(t => t.id !== id))
  }

  function toggleTarefa(id) {
    setTarefas(prev =>
        prev.map(t => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    )
  }

  function limparConcluidas() {
    setTarefas(prev => prev.filter(t => !t.concluida))
  }

  const concluidas = tarefas.filter(t => t.concluida).length
  const total = tarefas.length
  const progresso = total === 0 ? 0 : Math.round((concluidas / total) * 100)

  const tarefasFiltradas = tarefas.filter(t => {
    if (filtro === 'ativas') return !t.concluida
    if (filtro === 'concluidas') return t.concluida
    return true
  })

  return (
      <div className="card">
        <header className="card-header">
          <div>
            <h1 className="card-title">Minhas tarefas</h1>
            <p className="card-subtitle">
              {concluidas} de {total} concluída{concluidas !== 1 ? 's' : ''}
            </p>
          </div>
          <ProgressRing progresso={progresso} />
        </header>

        <div className="input-row">
          <input
              className="todo-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && adicionarTarefa()}
              placeholder="Adicionar nova tarefa..."
          />
          <button className="add-btn" onClick={adicionarTarefa} aria-label="Adicionar">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
                 stroke="white" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        <div className="filters">
          {['todas', 'ativas', 'concluidas'].map(f => (
              <button
                  key={f}
                  className={`filter-btn ${filtro === f ? 'active' : ''}`}
                  onClick={() => setFiltro(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
          ))}
        </div>

        <ul className="todo-list">
          {tarefasFiltradas.length === 0 ? (
              <li className="empty-state">
                <span className="empty-icon">✓</span>
                <span>Nada por aqui ainda</span>
              </li>
          ) : (
              tarefasFiltradas.map(tarefa => (
                  <TodoItem
                      key={tarefa.id}
                      tarefa={tarefa}
                      onToggle={() => toggleTarefa(tarefa.id)}
                      onRemover={() => removerTarefa(tarefa.id)}
                  />
              ))
          )}
        </ul>

        <footer className="card-footer">
          <span className="footer-count">{total} tarefa{total !== 1 ? 's' : ''}</span>
          {concluidas > 0 && (
              <button className="clear-btn" onClick={limparConcluidas}>
                Limpar concluídas
              </button>
          )}
        </footer>
      </div>
  )
}

export default App