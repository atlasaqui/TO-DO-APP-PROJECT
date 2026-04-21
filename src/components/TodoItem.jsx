function TodoItem({ tarefa, onToggle, onRemover }) {
    return (
        <li className={`todo-item ${tarefa.concluida ? 'done' : ''}`}>
            <button
                className={`check-box ${tarefa.concluida ? 'checked' : ''}`}
                onClick={onToggle}
                aria-label="Marcar como concluída"
            >
                {tarefa.concluida && (
                    <svg width="10" height="10" fill="none" viewBox="0 0 12 12"
                         stroke="white" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                    </svg>
                )}
            </button>

            <span className="item-text">{tarefa.texto}</span>

            <button className="del-btn" onClick={onRemover} aria-label="Remover tarefa">
                <svg width="14" height="14" fill="none" viewBox="0 0 16 16"
                     stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" d="M4 4l8 8M12 4l-8 8" />
                </svg>
            </button>
        </li>
    )
}

export default TodoItem