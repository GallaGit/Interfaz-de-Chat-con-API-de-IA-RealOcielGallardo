import type { LastResponseMetrics, TokenUsage } from "@/types/chat";

interface TokenMetricsProps {
  sessionUsage: TokenUsage;
  lastMetrics: LastResponseMetrics | null;
}

function MetricItem({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-surface/40 px-3 py-2">
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

export function TokenMetrics({ sessionUsage, lastMetrics }: TokenMetricsProps) {
  return (
    <div className="glass-panel border-b border-white/10 px-4 py-4 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Synthetix
            </p>
            <h1 className="text-lg font-semibold text-foreground">
              Token Tracker
            </h1>
          </div>
          {lastMetrics ? (
            <p className="rounded-lg border border-white/10 bg-surface/40 px-3 py-1.5 text-xs text-muted">
              Modelo activo:{" "}
              <span className="font-medium text-foreground">
                {lastMetrics.model}
              </span>
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          <MetricItem
            label="Prompt"
            value={lastMetrics?.usage.prompt_tokens ?? 0}
          />
          <MetricItem
            label="Completion"
            value={lastMetrics?.usage.completion_tokens ?? 0}
          />
          <MetricItem
            label="Total (ultima)"
            value={lastMetrics?.usage.total_tokens ?? 0}
          />
          <MetricItem
            label="Prompt sesion"
            value={sessionUsage.prompt_tokens}
          />
          <MetricItem
            label="Completion sesion"
            value={sessionUsage.completion_tokens}
          />
          <MetricItem
            label="Sesion total"
            value={sessionUsage.total_tokens}
          />
          <MetricItem
            label="Tiempo (ms)"
            value={lastMetrics?.responseTimeMs ?? 0}
          />
          <MetricItem
            label="Tokens/s"
            value={lastMetrics?.tokensPerSecond ?? 0}
          />
        </div>
      </div>
    </div>
  );
}
