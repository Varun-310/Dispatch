import { motion } from 'framer-motion'
import { useState } from 'react'

export default function InputStage({ onStart }) {
    const [topic, setTopic] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (topic.trim()) {
            onStart(topic)
        }
    }

    return (
        <motion.div
            className="input-stage"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
        >
            <h1 className="dispatch-title">DISPATCH</h1>
            <p className="dispatch-subtitle">Mission Control Research Assistant</p>

            <form className="input-container" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="mission-input"
                    placeholder="ENTER RESEARCH DIRECTIVE..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    autoFocus
                />
            </form>
        </motion.div>
    )
}
