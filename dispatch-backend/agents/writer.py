from services.groq import GroqService

groq = GroqService()

SYSTEM_PROMPT = """You are the WRITER agent.
Given the topic, findings, and implications from the Analyst, draft a structured report.
Return JSON strictly in this format:
{
  "executive_summary": "3 concise sentences summarizing the entire research.",
  "report_body": "Detailed paragraphs incorporating findings and implications."
}"""

def run_writer(topic: str, findings: list[dict], implications: str) -> dict:
    context = []
    for f in findings:
        context.append(f"Finding: {f['finding']}\nEvidence: {f['evidence']}\nConfidence: {f['confidence']}")
        
    prompt = f"Topic: {topic}\n\nFindings:\n{chr(10).join(context)}\n\nImplications:\n{implications}"
    
    res = groq.generate_json(SYSTEM_PROMPT, prompt)
    return {
        "executive_summary": res.get("executive_summary", ""),
        "report_body": res.get("report_body", "")
    }
