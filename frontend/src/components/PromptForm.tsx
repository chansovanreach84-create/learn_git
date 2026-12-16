"use client";

import type { FormEvent, KeyboardEvent } from "react";

interface PromptFormProps {
  prompt: string;
  maxTokens: number;
  isLoading: boolean;
  onPromptChange: (value: string) => void;
  onMaxTokensChange: (value: number) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const PRESET_LIMITS = [25, 50, 100, 250];

const SAMPLE_VALID_PROMPT =
  "Summarize the main benefits of clean API validation and clear error handling in modern web applications.";

const SAMPLE_LONG_PROMPT =
  "Design a resilient microservices architecture that includes distributed tracing, centralized logging, automated canary deployments, circuit breakers, rate limiting, token budget enforcement, real-time cost observability, schema validation at every boundary, automated integration testing, blue-green rollouts, disaster recovery drills, multi-region failover strategies, strict CORS policies, graceful degradation patterns, and comprehensive developer documentation for onboarding engineers quickly and safely.";

export function PromptForm({
  prompt,
  maxTokens,
  isLoading,
  onPromptChange,
  onMaxTokensChange,
  onSubmit,
  onReset,
}: PromptFormProps) {
  const liveWordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      onSubmit();
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-200/60"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="prompt-input"
          className="text-sm font-medium text-slate-800"
        >
          Prompt Text
        </label>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => onPromptChange(SAMPLE_VALID_PROMPT)}
            className="rounded-md px-2 py-1 font-medium text-indigo-600 transition hover:bg-indigo-50"
          >
            Valid sample
          </button>
          <span className="text-slate-300">•</span>
          <button
            type="button"
            onClick={() => onPromptChange(SAMPLE_LONG_PROMPT)}
            className="rounded-md px-2 py-1 font-medium text-rose-600 transition hover:bg-rose-50"
          >
            Over-limit sample
          </button>
        </div>
      </div>

      <textarea
        id="prompt-input"
        rows={6}
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Paste or write your AI prompt here to check token usage and estimated cost..."
        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
      />

      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        <span className="font-mono">
          {liveWordCount} {liveWordCount === 1 ? "word" : "words"} ·{" "}
          {prompt.length} chars
        </span>
        <span className="hidden sm:inline">Tip: Press ⌘/Ctrl + Enter</span>
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="max-tokens-input"
            className="text-xs font-medium uppercase tracking-wider text-slate-500"
          >
            Max Token Limit
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <input
              id="max-tokens-input"
              type="number"
              min={1}
              max={100000}
              value={Number.isNaN(maxTokens) ? "" : maxTokens}
              onChange={(event) => {
                const parsed = Number.parseInt(event.target.value, 10);
                onMaxTokensChange(Number.isNaN(parsed) ? 1 : Math.max(1, parsed));
              }}
              className="w-24 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm font-medium text-slate-900 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />
            <div className="flex items-center gap-1.5">
              {PRESET_LIMITS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onMaxTokensChange(preset)}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium transition ${
                    maxTokens === preset
                      ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {prompt.length > 0 && (
            <button
              type="button"
              onClick={onReset}
              disabled={isLoading}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Analyzing...
              </>
            ) : (
              "Analyze Prompt"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
