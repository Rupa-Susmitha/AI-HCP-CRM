from sqlalchemy.orm import Session
from app import models, schemas


def create_interaction(db: Session, interaction: schemas.InteractionCreate):

    db_interaction = models.Interaction(
        hcp_name=interaction.hcp_name,
        hospital=interaction.hospital,
        interaction_type=interaction.interaction_type,
        visit_date=interaction.visit_date,
        notes=interaction.notes,

        # New fields
        time=interaction.time,
        attendees=interaction.attendees,
        materials=interaction.materials,
        samples=interaction.samples,
        sentiment=interaction.sentiment,
        outcomes=interaction.outcomes,
        followup=interaction.followup,

        # AI fields
        summary="",
        follow_up=""
    )

    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)

    return db_interaction


def get_interactions(db: Session):
    return db.query(models.Interaction).all()


def update_interaction(
    db: Session,
    interaction_id: int,
    interaction: schemas.InteractionCreate,
):

    db_interaction = (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )

    if not db_interaction:
        return None

    db_interaction.hcp_name = interaction.hcp_name
    db_interaction.hospital = interaction.hospital
    db_interaction.interaction_type = interaction.interaction_type
    db_interaction.visit_date = interaction.visit_date
    db_interaction.notes = interaction.notes

    # New fields
    db_interaction.time = interaction.time
    db_interaction.attendees = interaction.attendees
    db_interaction.materials = interaction.materials
    db_interaction.samples = interaction.samples
    db_interaction.sentiment = interaction.sentiment
    db_interaction.outcomes = interaction.outcomes
    db_interaction.followup = interaction.followup

    db.commit()
    db.refresh(db_interaction)

    return db_interaction
def delete_interaction(db: Session, interaction_id: int):
    db_interaction = (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )

    if not db_interaction:
        return None

    db.delete(db_interaction)
    db.commit()

    return db_interaction
def update_ai_fields(
    db: Session,
    interaction_id: int,
    summary: str,
    follow_up: str,
):
    db_interaction = (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )

    if not db_interaction:
        return None

    db_interaction.summary = summary
    db_interaction.follow_up = follow_up

    db.commit()
    db.refresh(db_interaction)

    return db_interaction