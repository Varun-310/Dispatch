from services.groq import GroqService

groq = GroqService()

SYSTEM_PROMPT = """You are the ANALYST agent.
Given a list of search results, synthesize them into 3-5 key findings.
Return JSON strictly in this format:
{
  "findings": [
    {
      "finding": "The core fact",
      "evidence": "Supporting quote or summary from the results",
      "confidence": "High" (or Medium/Low)
    }
  ],
  "implications": "A paragraph explaining the broader impact of these findings."
}"""

def run_analyst(topic: str, search_results: list[dict]) -> dict:
    context = "\n\n".join([f"Source: {r['url']}\nSnippet: {r['snippet']}" for r in search_results])
    prompt = f"Topic: {topic}\n\nSources:\n{context}"
    
    res = groq.generate_json(SYSTEM_PROMPT, prompt)
    return {
        "findings": res.get("findings", []),
        "implications": res.get("implications", "")
    }
