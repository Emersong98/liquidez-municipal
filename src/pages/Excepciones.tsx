import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertTriangle, ShieldAlert } from "lucide-react";
import { formatCLPFull, MOCK_MOVIMIENTOS } from "@/lib/mock-data";
import { toast } from "sonner";

const bloqueados = MOCK_MOVIMIENTOS.filter((m) => m.estado === "Bloqueado");

export default function Excepciones() {
  const [evalItem, setEvalItem] = useState<(typeof bloqueados)[0] | null>(null);
  const [justificacion, setJustificacion] = useState("");

  const handleAprobar = () => {
    if (!justificacion.trim()) {
      toast.error("Debe ingresar una justificación");
      return;
    }
    toast.success(`Excepción aprobada: ${evalItem?.descripcion}`);
    setEvalItem(null);
    setJustificacion("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground tracking-wide flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-[hsl(var(--warning))]" />
          Solicitudes Bloqueadas
        </h1>
        <p className="text-xs text-muted-foreground font-mono mt-1">
          Solicitudes que superan el presupuesto variable y requieren evaluación
          de excepción
        </p>
      </div>

      <div className="space-y-3">
        {bloqueados.map((item) => (
          <Card key={item.id} className="terminal-card glow-red">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-destructive" />
                    <span className="text-sm font-medium text-foreground">
                      {item.descripcion}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.unidad} · {item.fecha}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="font-mono text-sm text-foreground">
                      {formatCLPFull(item.monto)}
                    </span>
                    <Badge className="bg-destructive/20 text-destructive border-destructive/30 text-[10px]">
                      Bloqueado
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-[10px] text-muted-foreground"
                    >
                      {item.categoria}
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEvalItem(item)}
                  className="border-[hsl(var(--warning))]/40 text-[hsl(var(--warning))] hover:bg-[hsl(var(--warning))]/10"
                >
                  Evaluar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {bloqueados.length === 0 && (
          <Card className="terminal-card">
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground text-sm">
                No hay solicitudes bloqueadas pendientes.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Dialog
        open={!!evalItem}
        onOpenChange={(open) => !open && setEvalItem(null)}
      >
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              Evaluar Excepción
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {evalItem?.descripcion} —{" "}
              {evalItem ? formatCLPFull(evalItem.monto) : ""}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="p-3 rounded-md border border-destructive/30 bg-destructive/5">
              <p className="text-xs text-destructive font-mono">
                Esta solicitud fue bloqueada por superar el límite de
                presupuesto variable. Aprobar como excepción requiere
                justificación documentada.
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground font-mono">
                JUSTIFICACIÓN
              </label>
              <Textarea
                value={justificacion}
                onChange={(e) => setJustificacion(e.target.value)}
                placeholder="Ingrese la justificación para aprobar esta excepción..."
                className="bg-background/50 border-border resize-none h-24"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEvalItem(null)}>
              Cancelar
            </Button>
            <Button
              onClick={handleAprobar}
              className="bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] hover:bg-[hsl(var(--warning))]/90"
            >
              Aprobar Excepción
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
