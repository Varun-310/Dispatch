import json
from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from models.schemas import ResearchRequest
from graph.pipeline import pipeline

router = APIRouter()

@router.post("/start")
async def start_research(request: ResearchRequest):
    """
    Accepts topic, returns SSE stream.
    Each agent status change emits agent_update events.
    Final report_complete event delivers the full report.
    """
    
    async def sse_generator():
        try:
            # Yield initial status
            yield f"data: {json.dumps({'type': 'agent_update', 'agent': 'Searcher', 'status': 'Starting', 'message': f'Initializing research for: {request.topic}'})}\n\n"
            
            # The LangGraph pipeline is synchronous, we can run it in an executor in a real app
            # For this prototype, we'll just stream the graph steps
            
            # Since standard graph.stream yields states after each node, we can emit events
            current_state = {"topic": request.topic}
            for output in pipeline.stream(current_state):
                for node_name, state_update in output.items():
                    current_state.update(state_update)
                    yield f"data: {json.dumps({'type': 'agent_update', 'agent': node_name, 'status': 'Completed', 'message': f'{node_name} finished task.'})}\n\n"
                    
                    if node_name == "Writer":
                         report = {
                             "executive_summary": current_state.get("executive_summary", ""),
                             "findings": current_state.get("findings", []),
                             "implications": current_state.get("implications", ""),
                             "sources": current_state.get("search_results", []),
                             "fact_checks": current_state.get("fact_checks", [])
                         }
                         yield f"data: {json.dumps({'type': 'report_complete', 'report': report})}\n\n"
            
            yield f"data: {json.dumps({'type': 'done'})}\n\n"
            
        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"
            
    return StreamingResponse(sse_generator(), media_type="text/event-stream")
