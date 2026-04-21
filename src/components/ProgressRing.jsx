function ProgressRing({ progresso }) {
    const radius = 16
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (progresso / 100) * circumference

    return (
        <div className="progress-ring">
            <svg width="48" height="48" viewBox="0 0 40 40">
                <circle
                    className="ring-bg"
                    cx="20" cy="20" r={radius}
                    fill="none" stroke="#2a2a35" strokeWidth="3"
                />
                <circle
                    className="ring-fill"
                    cx="20" cy="20" r={radius}
                    fill="none" stroke="#7c6aff" strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: 'center',
                        transition: 'stroke-dashoffset 0.5s ease' }}
                />
            </svg>
            <span className="ring-label">{progresso}%</span>
        </div>
    )
}

export default ProgressRing