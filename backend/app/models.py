from sqlalchemy import Column, Integer, String, Text, Date, DateTime
from sqlalchemy.sql import func

from app.database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_name = Column(String(100), nullable=False)
    hospital = Column(String(150), nullable=False)
    interaction_type = Column(String(100), nullable=False)
    visit_date = Column(Date, nullable=False)
    notes = Column(Text, nullable=False)

    # New Fields
    time = Column(String(20))
    attendees = Column(Text)
    materials = Column(String(100))
    samples = Column(String(20))
    sentiment = Column(String(50))
    outcomes = Column(Text)
    followup = Column(Text)

    # AI Fields
    summary = Column(Text)
    follow_up = Column(Text)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
