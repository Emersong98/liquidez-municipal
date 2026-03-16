import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PRESUPUESTO,
  MESES,
  formatCLP,
  formatCLPFull,
  getVariableConsumption,
  generateYearProjection,
} from "@/lib/mock-data";
import type { Proyecto } from "@/lib/mock-data";
import {
  FilePlus,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  Trash2,
  Plus,
} from "lucide-react";
import { toast } from "sonner";

const CONSUMO_ACTUAL = 680_000_000;

export default function Solicitud() {
  const [monto, setMonto] = useState("");
  const [unidad, setUnidad] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [mesEjecucion, setMesEjecucion] = useState("");

  // Project simulator list
  const [proyectos, setProyectos] = useState<Proyecto[]>([]);

  const montoNum = parseInt(monto.replace(/\D/g, "")) || 0;
  const nuevoConsumo = CONSUMO_ACTUAL + montoNum;
  const { porcentaje, status, mensaje, bloqueado } =
    getVariableConsumption(nuevoConsumo);

  const progressColor =
    status === "verde"
      ? "bg-primary"
      : status === "amarillo"
        ? "bg-[hsl(var(--warning))]"
        : "bg-destructive";

  const addProyecto = () => {
    if (!monto || !descripcion || mesEjecucion === "") return;
    setProyectos((prev) => [
      ...prev,
      {
        nombre: descripcion || "Proyecto sin nombre",
        monto: montoNum,
        mes: parseInt(mesEjecucion),
      },
    ]);
    toast.success("Proyecto agregado al simulador");
    setMonto("");
    setDescripcion("");
  };

  const removeProyecto = (idx: number) => {
    setProyectos((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bloqueado) {
      toast.error("Solicitud BLOQUEADA: Presupuesto variable agotado");
      return;
    }
    toast.success("Solicitud enviada correctamente");
    setMonto("");
    setUnidad("");
    setCategoria("");
    setDescripcion("");
  };

  // Projection with projects
  const projection = generateYearProjection(0, proyectos);
  const saldoFinal = projection[11]?.saldoAcumulado ?? 0;
  const totalProyectos = proyectos.reduce((s, p) => s + p.monto, 0);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-xl font-semibold text-foreground tracking-wide flex items-center gap-2">
          <FilePlus className="h-5 w-5 text-accent" />
          Nueva Solicitud / Simulador de Proyectos
        </h1>
        <p className="text-xs text-muted-foreground font-mono mt-1">
          Ingrese solicitudes individuales o simule el impacto de múltiples
          proyectos en el saldo anual
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Form */}
        <Card className="terminal-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-mono text-muted-foreground tracking-wider">
              FORMULARIO DE SOLICITUD
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Unidad
                  </Label>
                  <Select value={unidad} onValueChange={setUnidad}>
                    <SelectTrigger className="bg-background/50 border-border">
                      <SelectValue placeholder="Seleccionar..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rrhh">RRHH</SelectItem>
                      <SelectItem value="informatica">Informática</SelectItem>
                      <SelectItem value="operaciones">Operaciones</SelectItem>
                      <SelectItem value="finanzas">Finanzas</SelectItem>
                      <SelectItem value="administracion">
                        Administración
                      </SelectItem>
                      <SelectItem value="transito">Tránsito</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Categoría
                  </Label>
                  <Select value={categoria} onValueChange={setCategoria}>
                    <SelectTrigger className="bg-background/50 border-border">
                      <SelectValue placeholder="Seleccionar..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rigido">Rígido</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Descripción / Nombre Proyecto
                </Label>
                <Textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Detalle de la solicitud..."
                  className="bg-background/50 border-border resize-none h-16"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Monto (CLP)
                  </Label>
                  <Input
                    value={monto}
                    onChange={(e) =>
                      setMonto(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="0"
                    className="bg-background/50 border-border font-mono"
                  />
                  {montoNum > 0 && (
                    <p className="text-[10px] text-muted-foreground font-mono">
                      {formatCLPFull(montoNum)}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Mes de Ejecución
                  </Label>
                  <Select value={mesEjecucion} onValueChange={setMesEjecucion}>
                    <SelectTrigger className="bg-background/50 border-border">
                      <SelectValue placeholder="Mes..." />
                    </SelectTrigger>
                    <SelectContent>
                      {MESES.map((m, i) => (
                        <SelectItem key={i} value={i.toString()}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Budget bar */}
              <div className="space-y-2 p-3 rounded-md border border-border bg-background/30">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground font-mono">
                    CONSUMO VARIABLE ({porcentaje.toFixed(1)}%)
                  </span>
                  <span className="font-mono text-muted-foreground">
                    {formatCLPFull(nuevoConsumo)} /{" "}
                    {formatCLPFull(PRESUPUESTO.variableDisponible)}
                  </span>
                </div>
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${progressColor}`}
                    style={{ width: `${Math.min(porcentaje, 100)}%` }}
                  />
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {status === "verde" && (
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  )}
                  {status === "amarillo" && (
                    <AlertTriangle className="h-3.5 w-3.5 text-[hsl(var(--warning))]" />
                  )}
                  {status === "rojo" && (
                    <ShieldAlert className="h-3.5 w-3.5 text-destructive" />
                  )}
                  <span
                    className={`text-[11px] font-mono ${
                      status === "verde"
                        ? "text-primary"
                        : status === "amarillo"
                          ? "text-[hsl(var(--warning))]"
                          : "text-destructive"
                    }`}
                  >
                    {mensaje}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  disabled={bloqueado || !monto || !unidad || !categoria}
                  className="flex-1"
                >
                  {bloqueado ? "BLOQUEADA" : "Enviar Solicitud"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={addProyecto}
                  disabled={!monto || mesEjecucion === ""}
                  className="gap-1"
                >
                  <Plus className="h-3 w-3" /> Simular
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Project Simulator */}
        <Card className="terminal-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-mono text-muted-foreground tracking-wider">
              SIMULADOR DE PROYECTOS
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {proyectos.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-xs font-mono">
                Agrega proyectos con el botón "Simular" para ver el impacto en
                el saldo anual
              </div>
            ) : (
              <>
                <div className="space-y-2 max-h-[240px] overflow-y-auto">
                  {proyectos.map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-2 rounded bg-background/30 border border-border"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-foreground truncate">
                          {p.nombre}
                        </div>
                        <div className="text-[10px] text-muted-foreground font-mono">
                          {MESES[p.mes]} · {formatCLP(p.monto)}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeProyecto(i)}
                        className="h-6 w-6 p-0"
                      >
                        <Trash2 className="h-3 w-3 text-danger" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-3 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-mono">
                      TOTAL PROYECTOS
                    </span>
                    <span className="font-mono font-bold text-foreground">
                      {formatCLP(totalProyectos)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground font-mono">
                      SALDO FINAL AÑO
                    </span>
                    <span
                      className={`font-mono font-bold ${saldoFinal >= 0 ? "text-success" : "text-danger"}`}
                    >
                      {formatCLP(saldoFinal)}
                    </span>
                  </div>

                  {/* Month-by-month impact */}
                  <div className="mt-2 space-y-1">
                    <div className="text-[9px] font-mono text-muted-foreground tracking-widest">
                      IMPACTO MENSUAL
                    </div>
                    <div className="grid grid-cols-6 gap-1">
                      {projection.map((m) => (
                        <div
                          key={m.mes}
                          className={`text-center p-1 rounded text-[9px] font-mono ${
                            m.enDeficit
                              ? "bg-danger/20 text-danger"
                              : "bg-success/10 text-success"
                          }`}
                        >
                          <div>{m.mes}</div>
                          <div className="font-bold">
                            {formatCLP(m.disponibilidad)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
