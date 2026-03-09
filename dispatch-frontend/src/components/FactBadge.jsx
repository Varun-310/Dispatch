export default function FactBadge({ claim, status, reasoning }) {
    return (
        <div className="fact-badge" title={reasoning}>
            <span className={`fact-icon ${status}`}>
                {status === 'Verified' ? '✓' : status === 'Uncertain' ? '⚠' : '✗'}
            </span>
            {status}
        </div>
    )
}
