export interface PromptRequest {
  prompt: string;
  max_tokens: number;
}

export interface TokenSuccessResponse {
  current_tokens: number;
  max_tokens: number;
  estimated_cost: number;
  status: string;
}

export interface TokenLimitErrorDetail {
  message: string;
  current_tokens: number;
  max_tokens: number;
  excess_tokens: number;
}

export type AnalyzeResult =
  | {
      ok: true;
      data: TokenSuccessResponse;
    }
  | {
      ok: false;
      kind: "limit_exceeded";
      error: TokenLimitErrorDetail;
    }
  | {
      ok: false;
      kind: "api_error";
      message: string;
    };
