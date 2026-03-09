import React from 'react'
import { AnimatePresence } from 'framer-motion'
import { useResearch } from '../hooks/useResearch'
import InputStage from '../components/InputStage'
import MissionStage from '../components/MissionStage'
import ReportStage from '../components/ReportStage'

export default function App() {
    const { status, topic, agents, logs, report, startResearch, reset } = useResearch()

    return (
        <>
            <div className="space-grid" />
            <AnimatePresence mode="wait">
                {status === 'INPUT' && (
                    <InputStage key="input" onStart={startResearch} />
                )}
                {status === 'MISSION' && (
                    <MissionStage key="mission" topic={topic} agents={agents} logs={logs} />
                )}
                {status === 'REPORT' && (
                    <ReportStage key="report" topic={topic} report={report} onReset={reset} />
                )}
            </AnimatePresence>
        </>
    )
}
