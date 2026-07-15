from langchain_core.tools import tool
from app.ai.llm import llm
from app.database import SessionLocal
from app.models import Interaction


@tool
def log_interaction(notes: str) -> str:
    """
    Log a new HCP interaction.
    """
    return f"Interaction logged: {notes}"


@tool
def edit_interaction(interaction_id: int, notes: str) -> str:
    """
    Edit an existing interaction.
    """
    return f"Interaction {interaction_id} updated."

@tool
def summarize_interaction(notes: str) -> str:
    """
    Generate AI summary for ONE interaction.
    """

    try:

        prompt = f"""
You are an AI CRM assistant.

Summarize this HCP interaction.

Interaction Notes:
{notes}

Return:
- Maximum 4 bullet points
- Professional
- Short
"""

        response = llm.invoke(prompt)

        return response.content

    except Exception as e:
        print("\n========== SUMMARY ERROR ==========")
        print(e)
        print("===================================\n")
        raise
@tool
def follow_up_recommendation(summary: str) -> str:
    """
    Generate follow-up recommendations for ONE interaction.
    """

    try:

        prompt = f"""
You are an AI assistant for a pharmaceutical CRM.

Interaction Details:

{summary}

Suggest exactly 3 professional follow-up actions.

Keep the response short and practical.
"""

        response = llm.invoke(prompt)

        return response.content

    except Exception as e:
        print("\n========== FOLLOW-UP ERROR ==========")
        print(e)
        print("=====================================\n")
        raise



@tool
def hcp_profile_lookup(hcp_name: str) -> str:
    """
    Retrieve HCP profile from the database.
    """

    db = SessionLocal()

    try:
        doctor = hcp_name.lower().replace("profile", "").strip()

        interactions = (
            db.query(Interaction)
            .filter(Interaction.hcp_name.ilike(f"%{doctor}%"))
            .all()
        )

        if not interactions:
            return f"No interactions found for {doctor}"

        result = f"Doctor: {interactions[0].hcp_name}\n"
        result += f"Hospital: {interactions[0].hospital}\n\n"
        result += "Interaction History:\n"

        for item in interactions:
            result += (
                f"- {item.visit_date} | "
                f"{item.interaction_type} | "
                f"{item.notes}\n"
            )

        return result

    except Exception as e:
        print("\n========== PROFILE ERROR ==========")
        print(e)
        print("===================================\n")
        raise

    finally:
        db.close()