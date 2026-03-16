import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import {
  PRESUPUESTO,
  GASTOS_FIJOS,
  MOCK_MOVIMIENTOS,
  formatCLPFull,
  getKPIData,
} from "@/lib/mock-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function Reporte() {
  const kpi = getKPIData();
  const variableMovimientos = MOCK_MOVIMIENTOS.filter(
    (m) => m.categoria === "Flexible",
  );
  const totalVariable = variableMovimientos.reduce((s, m) => s + m.monto, 0);

  return (
    <div className="space-y-6 max-w-4xl mx-auto relative">
      <Button
        onClick={() => window.print()}
        className="no-print fixed bottom-6 right-6 z-50 shadow-lg"
        size="lg"
      >
        <Printer className="h-4 w-4 mr-2" />
        Imprimir Reporte
      </Button>

      <div className="text-center space-y-1">
        <h1 className="text-xl font-semibold text-foreground tracking-wide">
          Reporte Ejecutivo de Liquidez
        </h1>
        <p className="text-xs text-muted-foreground font-mono">
          Período: Marzo 2026 · Generado:{" "}
          {new Date().toLocaleDateString("es-CL")}
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "Presupuesto Mensual",
            value: formatCLPFull(PRESUPUESTO.mensual),
          },
          {
            label: "Gastos Fijos",
            value: formatCLPFull(PRESUPUESTO.gastoFijoMensual),
          },
          {
            label: "Variable Ejecutado",
            value: formatCLPFull(kpi.gastoVariableActual),
          },
          {
            label: "Holgura Variable",
            value: formatCLPFull(kpi.margenVariableDisponible),
          },
        ].map((item) => (
          <Card key={item.label} className="terminal-card">
            <CardContent className="p-3 text-center">
              <p className="text-[10px] font-mono text-muted-foreground tracking-wider">
                {item.label}
              </p>
              <p className="text-lg font-mono font-bold text-foreground mt-1">
                {item.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Usage summary */}
      <Card className="terminal-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-mono text-muted-foreground tracking-wider">
            RESUMEN CAJA vs COMPROMISOS
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-2 rounded border border-border">
              <span className="text-xs text-muted-foreground">
                Uso Total del Techo
              </span>
              <span className="font-mono text-sm text-foreground">
                {kpi.porcentajeUsoTotal.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center p-2 rounded border border-border">
              <span className="text-xs text-muted-foreground">
                Uso Presupuesto Variable
              </span>
              <span
                className={`font-mono text-sm ${
                  kpi.semaforoStatus === "verde"
                    ? "text-primary"
                    : kpi.semaforoStatus === "amarillo"
                      ? "text-[hsl(var(--warning))]"
                      : "text-destructive"
                }`}
              >
                {kpi.porcentajeVariable.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center p-2 rounded border border-border">
              <span className="text-xs text-muted-foreground">Estado</span>
              <span
                className={`font-mono text-xs ${
                  kpi.semaforoStatus === "verde"
                    ? "text-primary"
                    : kpi.semaforoStatus === "amarillo"
                      ? "text-[hsl(var(--warning))]"
                      : "text-destructive"
                }`}
              >
                {kpi.semaforoMensaje}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Variable expenses executed */}
      <Card className="terminal-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-mono text-muted-foreground tracking-wider">
            GASTOS VARIABLES EJECUTADOS
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-[10px] font-mono text-muted-foreground">
                  FECHA
                </TableHead>
                <TableHead className="text-[10px] font-mono text-muted-foreground">
                  DESCRIPCIÓN
                </TableHead>
                <TableHead className="text-[10px] font-mono text-muted-foreground">
                  UNIDAD
                </TableHead>
                <TableHead className="text-[10px] font-mono text-muted-foreground text-right">
                  MONTO
                </TableHead>
                <TableHead className="text-[10px] font-mono text-muted-foreground text-center">
                  ESTADO
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {variableMovimientos.map((m) => (
                <TableRow
                  key={m.id}
                  className="border-border hover:bg-muted/30"
                >
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {m.fecha}
                  </TableCell>
                  <TableCell className="text-xs text-foreground">
                    {m.descripcion}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {m.unidad}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-foreground text-right">
                    {formatCLPFull(m.monto)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      className={
                        m.estado === "Aprobado"
                          ? "bg-primary/20 text-primary border-primary/30 text-[10px]"
                          : m.estado === "Bloqueado"
                            ? "bg-destructive/20 text-destructive border-destructive/30 text-[10px]"
                            : m.estado === "Aprobado_Con_Excepcion"
                              ? "bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30 text-[10px]"
                              : "text-[10px]"
                      }
                      variant={m.estado === "Pendiente" ? "outline" : "default"}
                    >
                      {m.estado.replace(/_/g, " ")}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="border-border bg-muted/20">
                <TableCell
                  className="text-xs font-bold text-foreground"
                  colSpan={3}
                >
                  TOTAL VARIABLE EJECUTADO
                </TableCell>
                <TableCell className="font-mono text-xs font-bold text-primary text-right">
                  {formatCLPFull(totalVariable)}
                </TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Fixed expenses */}
      <Card className="terminal-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-mono text-muted-foreground tracking-wider">
            DESGLOSE GASTOS FIJOS MENSUALES
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-[10px] font-mono text-muted-foreground">
                  CONCEPTO
                </TableHead>
                <TableHead className="text-[10px] font-mono text-muted-foreground">
                  CATEGORÍA
                </TableHead>
                <TableHead className="text-[10px] font-mono text-muted-foreground text-right">
                  MONTO
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {GASTOS_FIJOS.map((gasto, i) => (
                <TableRow key={i} className="border-border hover:bg-muted/30">
                  <TableCell className="text-xs text-foreground">
                    {gasto.nombre}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {gasto.categoria}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-foreground text-right">
                    {formatCLPFull(gasto.monto)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="border-border bg-muted/20">
                <TableCell
                  className="text-xs font-bold text-foreground"
                  colSpan={2}
                >
                  TOTAL GASTOS FIJOS
                </TableCell>
                <TableCell className="font-mono text-xs font-bold text-primary text-right">
                  {formatCLPFull(PRESUPUESTO.gastoFijoMensual)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
