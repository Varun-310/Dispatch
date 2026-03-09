from services.tavily import TavilyService
from services.groq import GroqService

tavily = TavilyService()
groq = GroqService()

SYSTEM_PROMPT = """You are the SEARCHER agent. 
Given a research topic, generate 3 specific search queries to gather comprehensive information.
Return a JSON object with a single key "queries" containing a list of strings."""

def run_searcher(topic: str) -> list[dict]:
    res = groq.generate_json(SYSTEM_PROMPT, f"Topic: {topic}")
    queries = res.get("queries", [topic])
    
    all_results = []
    seen_urls = set()
    
    for q in queries:
        results = tavily.search(q, max_results=3)
        for r in results:
            if r["url"] not in seen_urls:
                all_results.append(r)
                seen_urls.add(r["url"])
                
    # Sort and return top 8
    all_results.sort(key=lambda x: x["score"], reverse=True)
    return all_results[:8]
