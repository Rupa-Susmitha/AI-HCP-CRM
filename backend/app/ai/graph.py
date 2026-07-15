from langgraph.graph import StateGraph, END

from app.ai.state import AgentState
from app.ai.tools import (
    log_interaction,
    edit_interaction,
    summarize_interaction,
    follow_up_recommendation,
    hcp_profile_lookup,
)

def decide_action(state: AgentState):

    user_input = state["user_input"].lower()

    if "log" in user_input:
        state["response"] = log_interaction.invoke(
            {
                "notes": user_input
            }
        )

    elif "edit" in user_input:
        state["response"] = edit_interaction.invoke(
            {
                "interaction_id": 1,
                "notes": user_input
            }
        )

    elif "summary" in user_input or "summarize" in user_input:

        notes = (
            user_input
            .replace("summary", "")
            .replace("summarize", "")
            .strip()
        )

        state["response"] = summarize_interaction.invoke(
            {
                "notes": notes
            }
        )

    elif "follow" in user_input or "recommend" in user_input:

        notes = (
            user_input
            .replace("follow up", "")
            .replace("follow", "")
            .replace("recommend", "")
            .strip()
        )

        state["response"] = follow_up_recommendation.invoke(
            {
                "summary": notes
            }
        )

    elif "profile" in user_input or "doctor" in user_input:

        state["response"] = hcp_profile_lookup.invoke(
            {
                "hcp_name": user_input
            }
        )

    else:
        state["response"] = "I couldn't determine the requested action."

    return state


graph = StateGraph(AgentState)

graph.add_node("agent", decide_action)

graph.set_entry_point("agent")

graph.add_edge("agent", END)

crm_graph = graph.compile()