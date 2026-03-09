from pydantic import BaseModel
from typing import Optional

class ResearchRequest(BaseModel):
    topic: str

class AgentUpdate(BaseModel):
    agent: str
    status: str
    message: str

class SearchResult(BaseModel):
    title: str
    url: str
    snippet: str
    score: float

class Finding(BaseModel):
    finding: str
    evidence: str
    confidence: str

class FactCheck(BaseModel):
    claim: str
    status: str
    reasoning: str

class ResearchReport(BaseModel):
    executive_summary: str
    findings: list[Finding]
    implications: str
    sources: list[SearchResult]
    fact_checks: list[FactCheck]
