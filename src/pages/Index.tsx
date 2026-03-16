import { KPICard } from "@/components/dashboard/KPICard";
import { LiquidityGauge } from "@/components/dashboard/LiquidityGauge";
import { ProjectionChart } from "@/components/dashboard/ProjectionChart";
import { FixedExpensesTable } from "@/components/dashboard/FixedExpensesTable";
import {
  getKPIData,
  formatCLP,
  PRESUPUESTO,
  INGRESOS_MES,
  generateYearProjection,
} from "@/lib/mock-data";
import {
  Wallet,
  TrendingDown,
  Shield,
  AlertTriangle,
  DollarSign,
  Target,
} from "lucide-react";
import { useState } from "react";
import type { Proyecto } from "@/lib/mock-data";

const Dashboard = () => {
  const kpi = getKPIData();
  const [proyectos, setProyectos] = useState<Proyecto[]>([]);
  const projection = generateYearProjection(0, proyectos);

  console.log({ proyectos });

  // PMO: saldo final del año
  const saldoFinalAnual = projection[11]?.saldoAcumulado ?? 0;

  // Detect Mayo deficit
  const mayoData = projection[4]; // index 4 = May
  const mayoDeficit = mayoData.enDeficit
    ? Math.abs(mayoData.disponibilidad)
    : 0;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-foreground tracking-tight">
            Simulador PMO — Disponibilidad Financiera 2026
          </h1>
          <p className="text-[11px] text-muted-foreground font-mono">
            Municipalidad de San Fernando · Base Anual:{" "}
            {formatCLP(PRESUPUESTO.anual)} · Fijo Mensual:{" "}
            {formatCLP(PRESUPUESTO.gastoFijoMensual)}
          </p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPICard
          title="Ingreso Mes Actual"
          value={formatCLP(kpi.ingresoMes)}
          subtitle="Marzo 2026"
          icon={DollarSign}
          variant="default"
        />
        <KPICard
          title="Disponibilidad Mes"
          value={formatCLP(kpi.disponibilidadMes)}
          subtitle={`Ingreso - Fijo - Variable`}
          icon={Shield}
          variant={kpi.disponibilidadMes > 0 ? "success" : "danger"}
          trend={kpi.disponibilidadMes > 0 ? "up" : "down"}
          trendValue={`${((kpi.disponibilidadMes / kpi.ingresoMes) * 100).toFixed(0)}% libre`}
        />
        <KPICard
          title="Holgura Variable"
          value={formatCLP(kpi.margenVariableDisponible)}
          subtitle={`${kpi.porcentajeVariable.toFixed(1)}% consumido`}
          icon={TrendingDown}
          variant={
            kpi.semaforoStatus === "verde"
              ? "success"
              : kpi.semaforoStatus === "amarillo"
                ? "warning"
                : "danger"
          }
        />
        <KPICard
          title="Alertas Activas"
          value={kpi.alertasActivas.toString()}
          subtitle={
            kpi.bloqueado ? "SOLICITUDES BLOQUEADAS" : kpi.semaforoMensaje
          }
          icon={AlertTriangle}
          variant={kpi.alertasActivas > 0 ? "danger" : "default"}
        />
      </div>

      {/* Mayo Alert */}
      {mayoDeficit > 0 && (
        <div className="terminal-card p-3 border-destructive/50 flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-danger shrink-0" />
          <div>
            <div className="text-xs font-mono font-bold text-danger">
              ⚠ ALERTA MAYO — DÉFICIT OPERATIVO
            </div>
            <div className="text-[11px] text-muted-foreground font-mono">
              Mayo tiene un déficit de {formatCLP(mayoDeficit)} antes de usar
              saldo acumulado. Ingresos: {formatCLP(INGRESOS_MES[4].total)} vs
              Gasto Fijo: {formatCLP(PRESUPUESTO.gastoFijoMensual)}. Aporte
              Fiscal en mayo es apenas {formatCLP(INGRESOS_MES[4].aporteFiscal)}
              .
            </div>
          </div>
        </div>
      )}

      {/* PMO Summary Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="terminal-card p-4 flex flex-col justify-center items-center">
          <Target className="h-6 w-6 text-accent mb-2" />
          <div className="text-[10px] font-mono tracking-widest text-muted-foreground mb-1">
            RESUMEN PMO ANUAL
          </div>
          <div
            className={`text-3xl font-mono font-bold ${saldoFinalAnual >= 0 ? "text-success" : "text-danger"}`}
          >
            {formatCLP(saldoFinalAnual)}
          </div>
          <div className="text-[10px] text-muted-foreground font-mono mt-1">
            Monto Total para Nuevos Proyectos
          </div>
          <div className="text-[9px] text-muted-foreground font-mono mt-0.5">
            (Saldo Acumulado a Diciembre 2026)
          </div>
        </div>

        <div className="lg:col-span-2">
          <LiquidityGauge
            gastoVariable={kpi.gastoVariableActual}
            porcentaje={kpi.porcentajeVariable}
            status={kpi.semaforoStatus}
            mensaje={kpi.semaforoMensaje}
          />
        </div>
      </div>

      {/* Charts Row */}
      <ProjectionChart proyectos={proyectos} />

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <FixedExpensesTable />

        {/* Ingresos por Fuente - Mes Actual */}
        <div className="terminal-card p-4">
          <div className="text-[10px] font-mono tracking-widest text-muted-foreground mb-3">
            COMPOSICIÓN INGRESOS — MARZO 2026
          </div>
          <div className="space-y-3">
            {[
              {
                label: "Aporte Fiscal",
                value: INGRESOS_MES[2].aporteFiscal,
                color: "bg-accent",
              },
              {
                label: "Impuesto Territorial",
                value: INGRESOS_MES[2].impuestoTerritorial,
                color: "bg-primary",
              },
              {
                label: "Derechos de Aseo",
                value: INGRESOS_MES[2].derechosAseo,
                color: "bg-warning",
              },
              {
                label: "Otros Ingresos",
                value: INGRESOS_MES[2].otrosIngresos,
                color: "bg-muted-foreground",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${item.color}`} />
                <span className="text-xs text-muted-foreground flex-1">
                  {item.label}
                </span>
                <span className="text-xs font-mono text-foreground">
                  {formatCLP(item.value)}
                </span>
              </div>
            ))}
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="text-[10px] font-mono text-muted-foreground">
                TOTAL MES
              </span>
              <span className="text-sm font-mono font-bold text-foreground">
                {formatCLP(INGRESOS_MES[2].total)}
              </span>
            </div>
          </div>

          {/* Mini comparativa Mayo vs Marzo */}
          <div className="mt-4 pt-3 border-t border-border">
            <div className="text-[9px] font-mono tracking-widest text-muted-foreground mb-2">
              COMPARATIVA CRÍTICA
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded bg-success/10 border border-success/20 text-center">
                <div className="text-[9px] text-success font-mono">MARZO</div>
                <div className="text-sm font-mono font-bold text-success">
                  {formatCLP(INGRESOS_MES[2].total)}
                </div>
              </div>
              <div className="p-2 rounded bg-danger/10 border border-danger/20 text-center">
                <div className="text-[9px] text-danger font-mono">MAYO</div>
                <div className="text-sm font-mono font-bold text-danger">
                  {formatCLP(INGRESOS_MES[4].total)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
