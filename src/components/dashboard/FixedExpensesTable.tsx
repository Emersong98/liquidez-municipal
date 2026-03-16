import { GASTOS_FIJOS, formatCLPFull, PRESUPUESTO } from "@/lib/mock-data";
import { Progress } from "@/components/ui/progress";

export function FixedExpensesTable() {
  const total = GASTOS_FIJOS.reduce((s, g) => s + g.monto, 0);

  return (
    <div className="terminal-card p-4">
      <div className="text-[10px] font-mono tracking-widest text-muted-foreground mb-3">
        GASTOS FIJOS MENSUALES (RÍGIDOS)
      </div>

      <div className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
        {GASTOS_FIJOS.map((gasto) => {
          const pct = (gasto.monto / total) * 100;
          return (
            <div key={gasto.nombre} className="flex items-center gap-3 py-1">
              <div className="flex-1 min-w-0">
                <div className="text-xs text-foreground truncate">{gasto.nombre}</div>
                <div className="text-[10px] text-muted-foreground">{gasto.categoria}</div>
              </div>
              <div className="w-16">
                <Progress value={pct} className="h-1.5" />
              </div>
              <span className="text-xs font-mono text-foreground w-28 text-right">
                {formatCLPFull(gasto.monto)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
        <span className="text-[10px] font-mono text-muted-foreground">TOTAL RÍGIDO</span>
        <span className="text-sm font-mono font-bold text-foreground">
          {formatCLPFull(total)}
        </span>
      </div>
      <div className="flex justify-between items-center mt-1">
        <span className="text-[10px] font-mono text-muted-foreground">% DEL TECHO MENSUAL</span>
        <span className="text-xs font-mono text-warning">
          {((total / PRESUPUESTO.mensual) * 100).toFixed(1)}%
        </span>
      </div>
    </div>
  );
}
