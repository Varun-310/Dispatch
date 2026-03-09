export default function AgentCard({ role, status, message }) {
    return (
        <div className={`agent-card ${status}`}>
            <div className="agent-header">
                <div className="status-dot" />
                <h3 className="agent-role">{role}</h3>
            </div>
            <p className="agent-message">{message}</p>
        </div>
    )
}
