class TokenLimitError(Exception):
    """Raised when the analyzed prompt exceeds the configured max token limit."""

    def __init__(self, current_tokens: int, max_tokens: int):
        self.current_tokens = current_tokens
        self.max_tokens = max_tokens
        self.excess_tokens = current_tokens - max_tokens
        self.message = f"Prompt exceeds limit by {self.excess_tokens} tokens."
        super().__init__(self.message)
