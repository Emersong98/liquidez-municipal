import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FileSearch } from "lucide-react";
import { formatCLPFull, MOCK_MOVIMIENTOS } from "@/lib/mock-data";

function StatusBadge({ estado }: { estado: string }) {
  switch (estado) {
    case "Aprobado":
      return (
        <Badge className="bg-primary/20 text-primary border-primary/30 text-[10px]">
          Aprobado
        </Badge>
      );
    case "Bloqueado":
      return (
        <Badge className="bg-destructive/20 text-destructive border-destructive/30 text-[10px]">
          Bloqueado
        </Badge>
      );
    case "Aprobado_Con_Excepcion":
      return (
        <Badge className="bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/30 text-[10px]">
          Excepción
        </Badge>
      );
    case "Pendiente":
      return (
        <Badge variant="outline" className="text-muted-foreground text-[10px]">
          Pendiente
        </Badge>
      );
    default:
      return (
        <Badge variant="outline" className="text-[10px]">
          {estado}
        </Badge>
      );
  }
}

const excepciones = MOCK_MOVIMIENTOS.filter(
  (m) => m.estado === "Aprobado_Con_Excepcion",
).length;
const bloqueados = MOCK_MOVIMIENTOS.filter(
  (m) => m.estado === "Bloqueado",
).length;
const pendientes = MOCK_MOVIMIENTOS.filter(
  (m) => m.estado === "Pendiente",
).length;

export default function Auditoria() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground tracking-wide flex items-center gap-2">
          <FileSearch className="h-5 w-5 text-primary" />
          Auditoría de Movimientos
        </h1>
        <p className="text-xs text-muted-foreground font-mono mt-1">
          Registro completo de solicitudes y acciones sobre el presupuesto
          municipal
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "TOTAL SOLICITUDES",
            value: MOCK_MOVIMIENTOS.length.toString(),
            color: "text-foreground",
          },
          {
            label: "EXCEPCIONES",
            value: excepciones.toString(),
            color: "text-[hsl(var(--warning))]",
          },
          {
            label: "BLOQUEADOS",
            value: bloqueados.toString(),
            color: "text-destructive",
          },
          {
            label: "PENDIENTES",
            value: pendientes.toString(),
            color: "text-muted-foreground",
          },
        ].map((kpi) => (
          <Card key={kpi.label} className="terminal-card">
            <CardContent className="p-3 text-center">
              <p className="text-[10px] font-mono text-muted-foreground tracking-wider">
                {kpi.label}
              </p>
              <p className={`text-2xl font-mono font-bold ${kpi.color}`}>
                {kpi.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="terminal-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-mono text-muted-foreground tracking-wider">
            REGISTRO DE SOLICITUDES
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
                <TableHead className="text-[10px] font-mono text-muted-foreground">
                  CATEGORÍA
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
              {MOCK_MOVIMIENTOS.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-border hover:bg-muted/30"
                >
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {row.fecha}
                  </TableCell>
                  <TableCell className="text-xs text-foreground">
                    {row.descripcion}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {row.unidad}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${row.categoria === "Rígido" ? "text-destructive/70 border-destructive/30" : "text-primary border-primary/30"}`}
                    >
                      {row.categoria}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-foreground text-right">
                    {formatCLPFull(row.monto)}
                  </TableCell>
                  <TableCell className="text-center">
                    <StatusBadge estado={row.estado} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
