# 🚀 Dispatch

**AI-Powered Multi-Agent Research Assistant**

Dispatch deploys a team of specialized AI agents to research any topic — searching the web, analyzing findings, fact-checking claims, and producing a structured intelligence report, all streamed to your browser in real time.

---

## ✨ Features

- **Multi-Agent Pipeline** — Four specialized AI agents collaborate via a LangGraph state graph
- **Real-Time Web Search** — Tavily API powers deep, citation-backed internet research
- **Structured Reports** — Executive summary, key findings with confidence levels, implications, and sourced evidence
- **Automated Fact-Checking** — Each claim is independently verified against live web sources
- **Live SSE Streaming** — Watch each agent's progress in real time via Server-Sent Events
- **Blazing Fast Inference** — Groq's LLM API (Llama 3.1 8B) for ultra-low-latency AI responses

---

## 🏗️ Architecture

The backend orchestrates four agents in a sequential LangGraph pipeline. The frontend connects via SSE to display real-time agent progress and the final report.

```
User Input (Topic)
      │
      ▼
┌─────────────┐     ┌──────────┐     ┌──────────────┐     ┌────────┐
│  Searcher   │────▶│ Analyst  │────▶│ Fact-Checker  │────▶│ Writer │
│ (Tavily +   │     │ (Groq)   │     │ (Tavily +    │     │ (Groq) │
│  Groq)      │     │          │     │  Groq)       │     │        │
└─────────────┘     └──────────┘     └──────────────┘     └────────┘
      │                   │                  │                  │
  Generates          Synthesizes        Verifies each      Produces
  search queries     3-5 findings       claim against      executive
  & fetches          with confidence    web evidence       summary +
  top results        ratings                               full report
```

### Agent Roles

| Agent | Responsibility | Tools Used |
|-------|---------------|------------|
| **Searcher** | Generates search queries from the topic, fetches and deduplicates top results | Groq LLM, Tavily Search |
| **Analyst** | Synthesizes search results into 3–5 key findings with confidence ratings | Groq LLM |
| **Fact-Checker** | Independently verifies each finding against fresh web evidence | Groq LLM, Tavily Search |
| **Writer** | Produces a polished executive summary and detailed report body | Groq LLM |

---

## 🛠️ Tech Stack

### Backend

- **FastAPI** — High-performance async API framework
- **LangGraph** — Orchestrates the multi-agent state graph pipeline
- **Groq** — LLM inference (Llama 3.1 8B Instant)
- **Tavily** — AI-optimized web search with relevance scoring
- **SSE-Starlette** — Server-Sent Events for real-time streaming
- **Pydantic** — Request/response validation & settings management

### Frontend

- **React 18** — Component-based UI framework
- **Vite** — Lightning-fast dev server and bundler
- **Framer Motion** — Fluid animations and transitions

---

## 📁 Project Structure

```
Dispatch/
├── .env.example                  # Environment variable template
├── .gitignore
├── README.md
│
├── dispatch-backend/
│   ├── main.py                   # FastAPI app entrypoint
│   ├── config.py                 # Settings via pydantic-settings
│   ├── requirements.txt
│   ├── agents/
│   │   ├── searcher.py           # Web search query generation & execution
│   │   ├── analyst.py            # Findings synthesis & confidence scoring
│   │   ├── factchecker.py        # Claim verification against web sources
│   │   └── writer.py             # Report generation (summary + body)
│   ├── graph/
│   │   └── pipeline.py           # LangGraph state graph definition
│   ├── models/
│   │   └── schemas.py            # Pydantic request/response models
│   ├── routers/
│   │   └── research.py           # SSE streaming research endpoint
│   └── services/
│       ├── groq.py               # Groq LLM client wrapper
│       └── tavily.py             # Tavily search client wrapper
│
└── dispatch-frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── components/
        │   ├── InputStage.jsx    # Topic input form
        │   ├── MissionStage.jsx  # Live agent progress tracker
        │   ├── ReportStage.jsx   # Final report renderer
        │   ├── AgentCard.jsx     # Individual agent status card
        │   ├── FactBadge.jsx     # Fact-check status indicator
        │   └── LiveLog.jsx       # Real-time event log
        ├── hooks/
        │   └── useResearch.js    # SSE connection & state management
        └── pages/
            └── HomePage.jsx      # Main application page
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+ and npm
- [Groq API Key](https://console.groq.com/) (free tier)
- [Tavily API Key](https://tavily.com/) (free tier)

### 1. Clone the Repository

```bash
git clone https://github.com/Varun-310/Dispatch.git
cd Dispatch
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```
GROQ_API_KEY=your_groq_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
VITE_API_URL=http://localhost:8000
```

### 3. Start the Backend

```bash
cd dispatch-backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 4. Start the Frontend

```bash
cd dispatch-frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 📡 API Reference

### POST `/api/research/start`

Starts a research pipeline and streams progress via SSE.

**Request Body:**

```json
{
  "topic": "Impact of quantum computing on cybersecurity"
}
```

**SSE Event Types:**

| Event | Description |
|-------|-------------|
| `agent_update` | Agent status change (agent name, status, message) |
| `report_complete` | Final report payload (summary, findings, sources, fact-checks) |
| `error` | Error message if pipeline fails |
| `done` | Stream complete signal |

### GET `/health`

Returns `{"status": "ok", "service": "dispatch"}`

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by [Varun](https://github.com/Varun-310)
