import { useEffect, useRef } from 'react'

export default function LiveLog({ logs }) {
    const logEndRef = useRef(null)

    useEffect(() => {
        logEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [logs])

    return (
        <div className="live-log-container">
            {logs.map((log, i) => (
                <div key={i} className="log-entry">
                    <span className="log-time">[{log.time}]</span>
                    {log.msg}
                </div>
            ))}
            <div ref={logEndRef} />
        </div>
    )
}
