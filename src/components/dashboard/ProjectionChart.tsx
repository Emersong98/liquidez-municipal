import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Line,
  ComposedChart,
  Area,
} from "recharts";
import {
  generateYearProjection,
  formatCLP,
  PRESUPUESTO,
  INGRESOS_MES,
} from "@/lib/mock-data";
import type { Proyecto } from "@/lib/mock-data";
import { useState } from "react";
import { AlertTriangle, TrendingUp } from "lucide-react";
import { Slider } from "@/components/ui/slider";

interface ProjectionChartProps {
  proyectos?: Proyecto[];
}

export function ProjectionChart({ proyectos = [] }: ProjectionChartProps) {
  const [stressPercent, setStressPercent] = useState(0);
  const data = generateYearProjection(stressPercent, proyectos);

  // Chart data with income line
  const chartData = data.map((d, i) => ({
    ...d,
    ingresos: INGRESOS_MES[i].total * (1 - stressPercent / 100),
  }));

  const mesesDeficit = data.filter((d) => d.enDeficit);

  return (
    <div className="terminal-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-[10px] font-mono tracking-widest text-muted-foreground">
            PROYECCIÓN ANUAL — INGRESOS vs GASTOS
          </div>
          <div className="text-[10px] text-muted-foreground mt-0.5">
            Barras: Disponibilidad mensual (Verde = superávit, Rojo = déficit) ·
            Línea: Saldo Acumulado
          </div>
        </div>
      </div>

      {/* Stress Simulator */}
      <div className="terminal-card p-3 mb-4 bg-muted/30">
        <div className="flex items-center gap-2 mb-2">
          {stressPercent > 0 ? (
            <AlertTriangle className="h-3 w-3 text-danger" />
          ) : (
            <TrendingUp className="h-3 w-3 text-muted-foreground" />
          )}
          <span className="text-[10px] font-mono tracking-widest text-muted-foreground">
            SIMULADOR DE ESTRÉS — CAÍDA DE INGRESOS
          </span>
          <span
            className={`text-[11px] font-mono font-bold ml-auto ${stressPercent > 0 ? "text-danger" : "text-muted-foreground"}`}
          >
            {stressPercent > 0 ? `-${stressPercent}% INGRESOS` : "SIN ESTRÉS"}
          </span>
        </div>
        <Slider
          value={[stressPercent]}
          onValueChange={(v) => setStressPercent(v[0])}
          min={0}
          max={40}
          step={5}
          className="w-full"
        />
        <div className="flex justify-between text-[9px] text-muted-foreground font-mono mt-1">
          <span>0%</span>
          <span>-10%</span>
          <span>-20%</span>
          <span>-30%</span>
          <span>-40%</span>
        </div>
      </div>

      {/* Main Chart: Availability bars + Accumulated line */}
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 5, right: 10, left: 10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(142, 71%, 45%)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(142, 71%, 45%)"
                  stopOpacity={0.3}
                />
              </linearGradient>
              <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(0, 84%, 60%)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(0, 84%, 60%)"
                  stopOpacity={0.3}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 22%)" />
            <XAxis
              dataKey="mes"
              tick={{
                fontSize: 10,
                fontFamily: "JetBrains Mono",
                fill: "hsl(215, 20%, 65%)",
              }}
              stroke="hsl(217, 33%, 22%)"
            />
            <YAxis
              tick={{
                fontSize: 9,
                fontFamily: "JetBrains Mono",
                fill: "hsl(215, 20%, 65%)",
              }}
              tickFormatter={(v) => formatCLP(v)}
              stroke="hsl(217, 33%, 22%)"
              width={70}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(222, 47%, 11%)",
                border: "1px solid hsl(217, 33%, 22%)",
                borderRadius: "6px",
                fontFamily: "JetBrains Mono",
                fontSize: "11px",
              }}
              formatter={(value: number, name: string) => [
                formatCLP(value),
                name,
              ]}
              labelStyle={{ color: "hsl(215, 20%, 65%)" }}
            />

            {/* Stacked bars: Fixed + Variable */}
            <Bar
              dataKey="gastoFijo"
              stackId="gasto"
              fill="hsl(0, 60%, 40%)"
              opacity={0.7}
              name="Gasto Fijo"
            />
            <Bar
              dataKey="gastoVariable"
              stackId="gasto"
              fill="hsl(199, 89%, 48%)"
              opacity={0.6}
              name="Gasto Variable"
              radius={[2, 2, 0, 0]}
            />

            {/* Income line */}
            <Line
              type="monotone"
              dataKey="ingresos"
              stroke="hsl(142, 71%, 45%)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "hsl(142, 71%, 45%)" }}
              name="Ingresos"
            />

            {/* Accumulated balance line */}
            <Line
              type="monotone"
              dataKey="saldoAcumulado"
              stroke="hsl(38, 92%, 50%)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              name="Saldo Acumulado"
            />

            {/* Fixed cost reference */}
            <ReferenceLine
              y={PRESUPUESTO.gastoFijoMensual}
              stroke="hsl(0, 60%, 45%)"
              strokeDasharray="6 3"
              strokeWidth={1}
              label={{
                value: `Fijo $${(PRESUPUESTO.gastoFijoMensual / 1e9).toFixed(1)}B`,
                position: "right",
                style: {
                  fontSize: 8,
                  fontFamily: "JetBrains Mono",
                  fill: "hsl(0, 60%, 45%)",
                },
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-3 justify-center">
        {[
          { color: "hsl(0, 60%, 40%)", label: "Gasto Fijo" },
          { color: "hsl(199, 89%, 48%)", label: "Gasto Variable" },
          { color: "hsl(142, 71%, 45%)", label: "Ingresos" },
          {
            color: "hsl(38, 92%, 50%)",
            label: "Saldo Acumulado",
            dashed: true,
          },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div
              className="w-3 h-0.5"
              style={{
                backgroundColor: item.color,
                borderTop: item.dashed ? `2px dashed ${item.color}` : undefined,
                height: item.dashed ? 0 : 6,
                borderRadius: 1,
              }}
            />
            <span className="text-[9px] font-mono text-muted-foreground">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Deficit alerts */}
      {mesesDeficit.length > 0 && (
        <div className="mt-3 p-2 rounded bg-danger/10 border border-danger/30 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-danger shrink-0" />
          <span className="text-[10px] font-mono text-danger">
            DÉFICIT en {mesesDeficit.length} mes(es):{" "}
            {mesesDeficit
              .map((d) => `${d.mes} (${formatCLP(d.disponibilidad)})`)
              .join(", ")}
          </span>
        </div>
      )}
    </div>
  );
}
