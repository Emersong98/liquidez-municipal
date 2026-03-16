import { cn } from "@/lib/utils";
import { formatCLP, PRESUPUESTO } from "@/lib/mock-data";
import type { SemaforoStatus } from "@/lib/mock-data";

interface LiquidityGaugeProps {
  gastoVariable: number;
  porcentaje: number;
  status: SemaforoStatus;
  mensaje: string;
}

export function LiquidityGauge({
  gastoVariable,
  porcentaje,
  status,
  mensaje,
}: LiquidityGaugeProps) {
  // Clamp to 0-120 for gauge display (allow slight overshoot visual)
  const clampedPct = Math.min(120, Math.max(0, porcentaje));
  const angle = (clampedPct / 120) * 180;

  const isVerde = status === "verde";
  const isAmarillo = status === "amarillo";
  const isRojo = status === "rojo";

  return (
    <div className="terminal-card p-4">
      <div className="text-[10px] font-mono tracking-widest text-muted-foreground mb-3">
        SEMÁFORO — CONSUMO VARIABLE
      </div>

      <div className="flex flex-col items-center">
        {/* SVG Gauge */}
        <svg viewBox="0 0 200 120" className="w-full max-w-[240px]">
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Green zone: 0-50% → 0° to 75° */}
          <path
            d="M 20 100 A 80 80 0 0 1 55 30"
            fill="none"
            stroke="hsl(var(--success))"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />
          {/* Yellow zone: 51-79% → 75° to 118° */}
          <path
            d="M 55 30 A 80 80 0 0 1 130 28"
            fill="none"
            stroke="hsl(var(--warning))"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />
          {/* Red zone: 80-100%+ → 118° to 180° */}
          <path
            d="M 130 28 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="hsl(var(--destructive))"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />
          {/* Needle */}
          <line
            x1="100"
            y1="100"
            x2={100 + 65 * Math.cos(((180 - angle) * Math.PI) / 180)}
            y2={100 - 65 * Math.sin(((180 - angle) * Math.PI) / 180)}
            stroke="hsl(var(--foreground))"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="5" fill="hsl(var(--foreground))" />
          {/* Labels */}
          <text
            x="15"
            y="115"
            className="text-[8px] fill-muted-foreground"
            fontFamily="monospace"
          >
            0%
          </text>
          <text
            x="85"
            y="15"
            className="text-[8px] fill-muted-foreground"
            fontFamily="monospace"
          >
            50%
          </text>
          <text
            x="160"
            y="115"
            className="text-[8px] fill-muted-foreground"
            fontFamily="monospace"
          >
            100%
          </text>
        </svg>

        <div className="text-center mt-2">
          <span
            className={cn(
              "text-3xl font-mono font-bold",
              isVerde && "text-success",
              isAmarillo && "text-warning",
              isRojo && "text-danger",
            )}
          >
            {porcentaje.toFixed(1)}%
          </span>
          <div className="text-[10px] text-muted-foreground mt-1 font-mono">
            VARIABLE: {formatCLP(gastoVariable)} /{" "}
            {formatCLP(PRESUPUESTO.variableDisponible)}
          </div>
          <div
            className={cn(
              "mt-2 text-[10px] font-mono font-semibold px-2 py-0.5 rounded inline-block",
              isVerde && "bg-success/20 text-success",
              isAmarillo && "bg-warning/20 text-warning",
              isRojo && "bg-danger/20 text-danger",
            )}
          >
            {mensaje}
          </div>
        </div>
      </div>
    </div>
  );
}
