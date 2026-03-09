import { motion } from 'framer-motion'
import AgentCard from './AgentCard'
import LiveLog from './LiveLog'

export default function MissionStage({ topic, agents, logs }) {
    return (
        <motion.div
            className="mission-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
        >
            <header className="mission-header">
                <h2 className="small-logo">DISPATCH</h2>
                <div className="topic-display">DIRECTIVE: {topic}</div>
            </header>

            <div className="agents-grid">
                <AgentCard role="Searcher" status={agents.Searcher.status} message={agents.Searcher.message} />
                <AgentCard role="Analyst" status={agents.Analyst.status} message={agents.Analyst.message} />
                <AgentCard role="Fact-Checker" status={agents.FactChecker.status} message={agents.FactChecker.message} />
                <AgentCard role="Writer" status={agents.Writer.status} message={agents.Writer.message} />
            </div>

            <LiveLog logs={logs} />
        </motion.div>
    )
}
