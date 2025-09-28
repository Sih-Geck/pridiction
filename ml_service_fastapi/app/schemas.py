from pydantic import BaseModel

class PredictResponse(BaseModel):
    breed: str
    confidence: float
    species: str
