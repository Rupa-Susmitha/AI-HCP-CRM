from app.ai.graph import crm_graph


def run_agent(user_input: str):

    result = crm_graph.invoke(
        {
            "user_input": user_input,
            "action": None,
            "response": None,
            "interaction_id": None,
        }
    )

    return result["response"]