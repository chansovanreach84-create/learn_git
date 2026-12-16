"use client";

import { useState } from "react";
import { PromptForm } from "@/components/PromptForm";
import { ResultCard } from "@/components/ResultCard";
import { analyzePrompt } from "@/services/tokenApi";
import type { AnalyzeResult } from "@/types/token";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [maxTokens, setMaxTokens] = useState(50);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeResult | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    const response = await analyzePrompt({
      prompt,
      max_tokens: maxTokens,
    });
    setResult(response);
    setIsLoading(false);
  };

  const handleReset = () => {
    setPrompt("");
    setResult(null);
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-2xl space-y-6">
        <header className="text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            AI Token Guard
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Prompt Token & Cost Checker
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Validate your prompt against a token budget and estimate cost before sending it to an AI model.
          </p>
        </header>

        <PromptForm
          prompt={prompt}
          maxTokens={maxTokens}
          isLoading={isLoading}
          onPromptChange={setPrompt}
          onMaxTokensChange={setMaxTokens}
          onSubmit={handleAnalyze}
          onReset={handleReset}
        />

        <ResultCard result={result} />
      </div>
    </main>
  );
}
