from services.groq import GroqService
from services.tavily import TavilyService

groq = GroqService()
tavily = TavilyService()

SYSTEM_PROMPT = """You are the FACT-CHECKER agent.
Given a list of key claims, return a JSON verification for each. DO NOT verify locally, just structure the output based on search evidence provided.
Format:
{
  "results": [
    {
      "claim": "The exact claim",
      "status": "Verified" (or Uncertain/Disputed),
      "reasoning": "Brief explanation"
    }
  ]
}"""

def run_factchecker(findings: list[dict]) -> list[dict]:
    # Extract just the findings text
    claims = [f['finding'] for f in findings]
    
    results = []
    # For a real implementation, we would search each claim individually
    # but to save time & API calls, we'll verify the top 5 claims using a single search context
    for claim in claims[:5]:
        search_res = tavily.search(f"Fact check: {claim}", max_results=2)
        context = "\n".join([f"Search snippet: {r['snippet']}" for r in search_res])
        
        prompt = f"Claim to verify: {claim}\n\nEvidence from Search:\n{context}"
        try:
            res = groq.generate_json(SYSTEM_PROMPT, prompt)
            if res.get("results") and len(res["results"]) > 0:
                results.append(res["results"][0])
            else:
                 results.append({
                    "claim": claim,
                    "status": "Uncertain",
                    "reasoning": "Could not verify from sources."
                })
        except:
             results.append({
                "claim": claim,
                "status": "Uncertain",
                "reasoning": "Verification failed."
            })
            
    return results
