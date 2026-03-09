import { motion } from 'framer-motion'
import FactBadge from './FactBadge'

export default function ReportStage({ topic, report, onReset }) {
    if (!report) return null

    return (
        <motion.div
            className="report-stage"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            <header className="mission-header" style={{ marginBottom: 0 }}>
                <h2 className="small-logo" style={{ fontSize: '24px' }}>DISPATCH</h2>
                <div className="topic-display">REPORT: {topic}</div>
            </header>

            <div className="report-document">
                <section className="report-section">
                    <h3>Executive Summary</h3>
                    <div className="report-body">
                        {report.executive_summary}
                    </div>
                </section>

                <section className="report-section">
                    <h3>Key Findings</h3>
                    <div className="report-body">
                        {report.findings?.map((f, i) => (
                            <div key={i} className="finding-item">
                                <p>
                                    {f.finding}
                                    <span className={`confidence-badge conf-${f.confidence}`}>
                                        {f.confidence} Confidence
                                    </span>
                                </p>
                                <div className="finding-evidence">
                                    "{f.evidence}"
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="report-section">
                    <h3>Fact-Check Verification</h3>
                    <div className="report-body">
                        {report.fact_checks?.map((fc, i) => (
                            <div key={i} style={{ marginBottom: '1rem', fontSize: '15px' }}>
                                <div>{fc.claim}</div>
                                <FactBadge claim={fc.claim} status={fc.status} reasoning={fc.reasoning} />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="report-section">
                    <h3>Implications</h3>
                    <div className="report-body">
                        {report.implications}
                    </div>
                </section>

                <section className="report-section" style={{ marginBottom: 0 }}>
                    <h3>Sources</h3>
                    <div className="report-body" style={{ fontSize: '14px' }}>
                        {report.sources?.map((s, i) => (
                            <div key={i} className="source-item">
                                [{i + 1}] <a href={s.url} target="_blank" rel="noreferrer">{s.title || s.url}</a>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <button className="new-mission-btn" onClick={onReset}>
                    Initialize New Mission
                </button>
            </div>
        </motion.div>
    )
}
