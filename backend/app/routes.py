from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app import crud, schemas
from app.ai.agent import run_agent

router = APIRouter(prefix="/api", tags=["Interactions"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/interactions", response_model=schemas.InteractionResponse)
def create_interaction(
    interaction: schemas.InteractionCreate,
    db: Session = Depends(get_db)
):
    print(interaction.model_dump())   # <-- Add this line
    return crud.create_interaction(db, interaction)



@router.get("/interactions")
def get_interactions(db: Session = Depends(get_db)):
    return crud.get_interactions(db)
@router.put("/interactions/{interaction_id}",
            response_model=schemas.InteractionResponse)
def update_interaction(
    interaction_id: int,
    interaction: schemas.InteractionCreate,
    db: Session = Depends(get_db)
):

    updated = crud.update_interaction(
        db,
        interaction_id,
        interaction
    )

    if updated is None:
        return {"message": "Interaction not found"}

    return updated
@router.delete("/interactions/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db),
):
    deleted = crud.delete_interaction(db, interaction_id)

    if deleted is None:
        return {"message": "Interaction not found"}

    return {"message": "Interaction deleted successfully"}

@router.post("/chat", response_model=schemas.ChatResponse)
def chat(request: schemas.ChatRequest):

    response = run_agent(request.message)

    return schemas.ChatResponse(response=response)
@router.put("/interactions/{interaction_id}/ai")
def update_ai(
    interaction_id: int,
    data: dict,
    db: Session = Depends(get_db)
):

    return crud.update_ai_fields(
        db,
        interaction_id,
        data["summary"],
        data["follow_up"]
    )


    