from pydantic import BaseModel, Field


class PromptRequest(BaseModel):
    prompt: str
    max_tokens: int = Field(default=50, ge=1)


class TokenResponse(BaseModel):
    current_tokens: int
    max_tokens: int
    estimated_cost: float
    status: str
