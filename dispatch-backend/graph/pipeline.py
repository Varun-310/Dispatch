from typing import TypedDict, Annotated, Sequence
import operator
from langgraph.graph import StateGraph, END

from agents.searcher import run_searcher
from agents.analyst import run_analyst
from agents.writer import run_writer
from agents.factchecker import run_factchecker

class ResearchState(TypedDict):
    topic: str
    search_results: list[dict]
    findings: list[dict]
    implications: str
    executive_summary: str
    report_body: str
    fact_checks: list[dict]
    
# Node functions
def search_node(state: ResearchState):
    results = run_searcher(state["topic"])
    return {"search_results": results}

def parse_analysis_node(state: ResearchState):
    res = run_analyst(state["topic"], state["search_results"])
    return {
        "findings": res["findings"],
        "implications": res["implications"]
    }

def factcheck_node(state: ResearchState):
    checks = run_factchecker(state["findings"])
    return {"fact_checks": checks}

def write_node(state: ResearchState):
    res = run_writer(state["topic"], state["findings"], state["implications"])
    return {
        "executive_summary": res["executive_summary"],
        "report_body": res["report_body"]
    }

def build_pipeline():
    workflow = StateGraph(ResearchState)
    
    workflow.add_node("Searcher", search_node)
    workflow.add_node("Analyst", parse_analysis_node)
    workflow.add_node("FactChecker", factcheck_node)
    workflow.add_node("Writer", write_node)
    
    workflow.set_entry_point("Searcher")
    workflow.add_edge("Searcher", "Analyst")
    workflow.add_edge("Analyst", "FactChecker")
    workflow.add_edge("FactChecker", "Writer")
    workflow.add_edge("Writer", END)
    
    return workflow.compile()

pipeline = build_pipeline()
