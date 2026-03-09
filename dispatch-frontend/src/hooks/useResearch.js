import { useState, useCallback } from 'react'

export function useResearch() {
    const [status, setStatus] = useState('INPUT') // INPUT | MISSION | REPORT
    const [topic, setTopic] = useState('')

    // Agent states: Record<AgentName, { status: idle|active|complete, message: string }>
    const [agents, setAgents] = useState({
        Searcher: { status: 'idle', message: 'Awaiting deployment...' },
        Analyst: { status: 'idle', message: 'Awaiting deployment...' },
        FactChecker: { status: 'idle', message: 'Awaiting deployment...' },
        Writer: { status: 'idle', message: 'Awaiting deployment...' }
    })

    // Logs
    const [logs, setLogs] = useState([])

    // Final Report
    const [report, setReport] = useState(null)

    const startResearch = useCallback(async (queryTopic) => {
        setTopic(queryTopic)
        setStatus('MISSION')
        setReport(null)
        setLogs([{ time: new Date().toLocaleTimeString(), msg: `INITIATING PROTOCOL: ${queryTopic}` }])
        setAgents({
            Searcher: { status: 'idle', message: 'Awaiting deployment...' },
            Analyst: { status: 'idle', message: 'Awaiting deployment...' },
            FactChecker: { status: 'idle', message: 'Awaiting deployment...' },
            Writer: { status: 'idle', message: 'Awaiting deployment...' }
        })

        try {
            // Using a fetch that drops gracefully. For an SSE, we use fetch and stream.
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/research/start`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic: queryTopic })
            })

            const reader = response.body.getReader()
            const decoder = new TextDecoder()

            while (true) {
                const { done, value } = await reader.read()
                if (done) break

                const chunk = decoder.decode(value, { stream: true })
                const lines = chunk.split('\n')

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const dataStr = line.slice(6)
                        try {
                            const parsed = JSON.parse(dataStr)

                            if (parsed.type === 'agent_update') {
                                setAgents(prev => {
                                    // if an agent just completed, any previous active agents should be completed too in sequence
                                    const next = { ...prev }
                                    if (parsed.agent) {
                                        next[parsed.agent] = {
                                            status: parsed.status === 'Completed' ? 'complete' : 'active',
                                            message: parsed.message
                                        }
                                    }
                                    return next
                                })
                                setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg: `[${parsed.agent || 'SYSTEM'}] ${parsed.message}` }])
                            }
                            else if (parsed.type === 'report_complete') {
                                setReport(parsed.report)
                                setStatus('REPORT')
                            }
                            else if (parsed.type === 'error') {
                                setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg: `[ERROR] ${parsed.message}` }])
                            }
                        } catch (e) {
                            // Ignored or half-chunk
                        }
                    }
                }
            }
        } catch (err) {
            setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), msg: `[CONNECTION ERROR] ${err.message}` }])
        }
    }, [])

    const reset = useCallback(() => {
        setStatus('INPUT')
        setTopic('')
        setReport(null)
    }, [])

    return {
        status,
        topic,
        agents,
        logs,
        report,
        startResearch,
        reset
    }
}
