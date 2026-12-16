from exceptions import TokenLimitError


def analyze_prompt(prompt: str, max_tokens: int) -> dict:
    """Count word-based tokens, validate against max_tokens, and estimate cost."""
    words = prompt.strip().split()
    current_tokens = len(words)

    if current_tokens > max_tokens:
        raise TokenLimitError(current_tokens, max_tokens)

    # Calculate estimated cost at $0.0001 per token
    estimated_cost = round(current_tokens * 0.0001, 6)

    return {
        "current_tokens": current_tokens,
        "max_tokens": max_tokens,
        "estimated_cost": estimated_cost,
        "status": "valid",
    }
