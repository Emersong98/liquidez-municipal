import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatCLPFull, GASTOS_FIJOS } from "@/lib/mock-data";
import { CalendarDays, ArrowRight } from "lucide-react";

// Fixed expenses distributed across payment dates in the month
const PAGOS_FIJOS = [
  {
    fecha: new Date(2026, 3, 1),
    pagos: [
      { descripcion: "Remuneraciones (Planta/Contrata)", unidad: "RRHH", monto: 318_000_000, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Remuneraciones (Honorarios)", unidad: "RRHH", monto: 310_000_000, estado: "Aprobado", tipo: "Fijo" },
    ],
  },
  {
    fecha: new Date(2026, 3, 5),
    pagos: [
      { descripcion: "Servicios Básicos", unidad: "Finanzas", monto: 118_000_000, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Arriendos Diversos", unidad: "Administración", monto: 22_130_902, estado: "Aprobado", tipo: "Fijo" },
    ],
  },
  {
    fecha: new Date(2026, 3, 10),
    pagos: [
      { descripcion: "Starco - Aseo Domiciliario", unidad: "Dirección de Aseo", monto: 381_000_000, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Reparación Vehículos", unidad: "Operaciones", monto: 28_500_000, estado: "Aprobado_Con_Excepcion", tipo: "Variable" },
    ],
  },
  {
    fecha: new Date(2026, 3, 15),
    pagos: [
      { descripcion: "Ecoverde - Áreas Verdes", unidad: "Medio Ambiente", monto: 61_338_595, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Seguridad Vip - Guardias", unidad: "Seguridad", monto: 26_297_626, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Cas Chile", unidad: "Servicios", monto: 5_896_948, estado: "Aprobado", tipo: "Fijo" },
    ],
  },
  {
    fecha: new Date(2026, 3, 19),
    pagos: [
      { descripcion: "Transferencias Corp. Municipal", unidad: "Finanzas", monto: 160_000_000, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Auter - Semáforos", unidad: "Infraestructura", monto: 6_801_965, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Correos de Chile - Mensajería", unidad: "Servicios", monto: 1_200_000, estado: "Aprobado", tipo: "Fijo" },
    ],
  },
  {
    fecha: new Date(2026, 4, 1),
    pagos: [
      { descripcion: "Remuneraciones (Planta/Contrata)", unidad: "RRHH", monto: 318_000_000, estado: "Aprobado", tipo: "Fijo" },
      { descripcion: "Remuneraciones (Honorarios)", unidad: "RRHH", monto: 310_000_000, estado: "Aprobado", tipo: "Fijo" },
    ],
  },
];

const pagosDates = PAGOS_FIJOS.map((p) => p.fecha);

export default function Calendario() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [sheetOpen, setSheetOpen] = useState(false);

  const selectedPagos = selectedDate
    ? PAGOS_FIJOS.find(
        (p) => p.fecha.toDateString() === selectedDate.toDateString()
      )
    : null;

  const handleSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date && PAGOS_FIJOS.some((p) => p.fecha.toDateString() === date.toDateString())) {
      setSheetOpen(true);
    }
  };

  const totalSelected = selectedPagos?.pagos.reduce((s, p) => s + p.monto, 0) ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground tracking-wide flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" />
          Calendario de Tesorería
        </h1>
        <p className="text-xs text-muted-foreground font-mono mt-1">
          Pagos fijos y variables estimados a T+40 días · Haga clic en una fecha resaltada para ver detalle
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="terminal-card">
          <CardContent className="p-4">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleSelect}
              defaultMonth={new Date(2026, 3)}
              modifiers={{ pago: pagosDates }}
              modifiersClassNames={{
                pago: "bg-primary/20 text-primary font-bold border border-primary/40 rounded-md",
              }}
              className="w-full"
            />
          </CardContent>
        </Card>

        <Card className="terminal-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono text-muted-foreground tracking-wider">
              PRÓXIMOS VENCIMIENTOS T+40
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {PAGOS_FIJOS.map((entry, i) => {
              const totalFijo = entry.pagos.filter(p => p.tipo === "Fijo").reduce((s, p) => s + p.monto, 0);
              const totalVar = entry.pagos.filter(p => p.tipo === "Variable").reduce((s, p) => s + p.monto, 0);
              return (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedDate(entry.fecha);
                    setSheetOpen(true);
                  }}
                  className="w-full text-left p-3 rounded-md border border-border bg-background/50 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono">
                      {entry.fecha.toLocaleDateString("es-CL")}
                    </span>
                    <div className="flex gap-1">
                      {totalFijo > 0 && (
                        <Badge variant="outline" className="text-primary border-primary/30 text-[10px]">
                          {entry.pagos.filter(p => p.tipo === "Fijo").length} fijo{entry.pagos.filter(p => p.tipo === "Fijo").length > 1 ? "s" : ""}
                        </Badge>
                      )}
                      {totalVar > 0 && (
                        <Badge variant="outline" className="text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30 text-[10px]">
                          {entry.pagos.filter(p => p.tipo === "Variable").length} var
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="text-sm font-mono text-foreground mt-1 flex items-center gap-1">
                    {formatCLPFull(entry.pagos.reduce((s, p) => s + p.monto, 0))}
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="bg-card border-border">
          <SheetHeader>
            <SheetTitle className="text-foreground font-mono">
              Pagos {selectedDate?.toLocaleDateString("es-CL")}
            </SheetTitle>
          </SheetHeader>
          <div className="mt-4 space-y-3">
            {selectedPagos?.pagos.map((pago, i) => (
              <div key={i} className="p-3 rounded-md border border-border bg-background/50">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">{pago.descripcion}</p>
                  <Badge
                    variant="outline"
                    className={pago.tipo === "Fijo"
                      ? "text-destructive/80 border-destructive/30 text-[10px]"
                      : "text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30 text-[10px]"
                    }
                  >
                    {pago.tipo}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{pago.unidad}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-mono text-sm text-primary">{formatCLPFull(pago.monto)}</span>
                  <Badge
                    variant={pago.estado === "Aprobado_Con_Excepcion" ? "secondary" : "default"}
                    className={pago.estado === "Aprobado_Con_Excepcion" ? "bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))] text-[10px]" : "text-[10px]"}
                  >
                    {pago.estado.replace(/_/g, " ")}
                  </Badge>
                </div>
              </div>
            ))}
            {selectedPagos && (
              <div className="pt-3 border-t border-border flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono">TOTAL</span>
                <span className="font-mono text-lg text-primary">{formatCLPFull(totalSelected)}</span>
              </div>
            )}
            {!selectedPagos && (
              <p className="text-sm text-muted-foreground">No hay pagos programados para esta fecha.</p>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
