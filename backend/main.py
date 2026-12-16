from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from exceptions import TokenLimitError
from schemas import PromptRequest, TokenResponse
from token_service import analyze_prompt

app = FastAPI(title="AI Token Guard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/api/analyze", response_model=TokenResponse)
def check_tokens(request: PromptRequest):
    try:
        result = analyze_prompt(request.prompt, request.max_tokens)
        return result
    except TokenLimitError as e:
        raise HTTPException(
            status_code=400,
            detail={
                "message": e.message,
                "current_tokens": e.current_tokens,
                "max_tokens": e.max_tokens,
                "excess_tokens": e.excess_tokens,
            },
        )
