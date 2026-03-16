// Presupuesto Municipal San Fernando 2026 - Simulador PMO

// ═══════════════════════════════════════════════════════
// 1. INGRESOS MENSUALES DETALLADOS (Base 31.008 M)
// ═══════════════════════════════════════════════════════

const MESES = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];

// Aporte Fiscal (M$) — datos reales
const APORTE_FISCAL = [
  488_058_000, // Ene
  488_058_000, // Feb
  470_811_000, // Mar
  488_058_000, // Abr
  1_456_000, // May ← casi cero
  502_288_000, // Jun
  882_528_000, // Jul
  488_058_000, // Ago
  568_096_000, // Sep
  950_516_000, // Oct
  488_058_000, // Nov
  896_741_000, // Dic
];

// Impuesto Territorial — solo 4 meses
const IMPUESTO_TERRITORIAL = [
  0,
  0,
  0,
  0,
  536_257_000, // May
  0,
  405_788_000, // Jul
  0,
  0,
  452_204_000, // Oct
  0,
  388_546_000, // Dic
];

// Derechos de Aseo — solo 4 meses
const DERECHOS_ASEO = [
  0,
  0,
  0,
  0,
  34_493_000, // May
  0,
  18_254_000, // Jul
  0,
  0,
  24_196_000, // Oct
  0,
  17_682_000, // Dic
];

// Calcular subtotal de las fuentes anteriores
const SUBTOTAL_CONOCIDO =
  APORTE_FISCAL.reduce((s, v) => s + v, 0) +
  IMPUESTO_TERRITORIAL.reduce((s, v) => s + v, 0) +
  DERECHOS_ASEO.reduce((s, v) => s + v, 0);

const TOTAL_ANUAL = 31_008_000_000;
const REMANENTE_ANUAL = TOTAL_ANUAL - SUBTOTAL_CONOCIDO;

// Otros Ingresos: estacionalidad con picos en Marzo (Permisos) y Diciembre (Cierres)
const ESTACIONALIDAD_OTROS = [
  0.06, 0.06, 0.18, 0.08, 0.04, 0.07, 0.08, 0.07, 0.08, 0.08, 0.06, 0.14,
];
const OTROS_INGRESOS = ESTACIONALIDAD_OTROS.map((pct) =>
  Math.round(REMANENTE_ANUAL * pct),
);

// Total de ingresos por mes
export const INGRESOS_MES = MESES.map((_, i) => ({
  aporteFiscal: APORTE_FISCAL[i],
  impuestoTerritorial: IMPUESTO_TERRITORIAL[i],
  derechosAseo: DERECHOS_ASEO[i],
  otrosIngresos: OTROS_INGRESOS[i],
  total:
    APORTE_FISCAL[i] +
    IMPUESTO_TERRITORIAL[i] +
    DERECHOS_ASEO[i] +
    OTROS_INGRESOS[i],
}));

// ═══════════════════════════════════════════════════════
// 2. CONSTANTES PRESUPUESTARIAS
// ═══════════════════════════════════════════════════════

export const PRESUPUESTO = {
  anual: TOTAL_ANUAL,
  mensual: 2_584_000_000, // techo referencial promedio
  gastoFijoMensual: 1_400_000_000,
  variableDisponible: 1_173_000_000, // referencia para semáforo
};

export const GASTOS_FIJOS = [
  {
    nombre: "Starco - Aseo Domiciliario",
    monto: 381_000_000,
    categoria: "Servicios",
  },
  {
    nombre: "Auter - Semáforos",
    monto: 6_801_965,
    categoria: "Infraestructura",
  },
  {
    nombre: "Ecoverde - Áreas Verdes",
    monto: 61_338_595,
    categoria: "Servicios",
  },
  {
    nombre: "Seguridad Vip - Guardias",
    monto: 26_297_626,
    categoria: "Seguridad",
  },
  { nombre: "Cas Chile", monto: 5_896_948, categoria: "Servicios" },
  {
    nombre: "Correos de Chile - Mensajería",
    monto: 1_200_000,
    categoria: "Servicios",
  },
  { nombre: "Arriendos Diversos", monto: 22_130_902, categoria: "Arriendos" },
  {
    nombre: "Remuneraciones (Planta/Contrata)",
    monto: 318_000_000,
    categoria: "Personal",
  },
  {
    nombre: "Remuneraciones (Honorarios)",
    monto: 310_000_000,
    categoria: "Personal",
  },
  {
    nombre: "Servicios Básicos",
    monto: 118_000_000,
    categoria: "Servicios Básicos",
  },
  {
    nombre: "Transferencias Corp. Municipal",
    monto: 160_000_000,
    categoria: "Transferencias",
  },
];

// ═══════════════════════════════════════════════════════
// 3. FORMATO
// ═══════════════════════════════════════════════════════

export const formatCLP = (value: number): string => {
  if (Math.abs(value) >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (Math.abs(value) >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(0)}M`;
  }
  return `$${value.toLocaleString("es-CL")}`;
};

export const formatCLPFull = (value: number): string => {
  return `$${value.toLocaleString("es-CL")}`;
};

// ═══════════════════════════════════════════════════════
// 4. GASTO VARIABLE MOCK POR MES (simulado)
// ═══════════════════════════════════════════════════════

const GASTO_VARIABLE_MOCK = [
  420_000_000, // Ene
  510_000_000, // Feb
  680_000_000, // Mar (mes actual - parcial)
  600_000_000, // Abr (proyectado)
  350_000_000, // May ← reducido por precaución
  720_000_000, // Jun
  490_000_000, // Jul
  530_000_000, // Ago
  610_000_000, // Sep
  580_000_000, // Oct
  650_000_000, // Nov
  700_000_000, // Dic
];

export { MESES, GASTO_VARIABLE_MOCK };

// ═══════════════════════════════════════════════════════
// 5. PROYECCIÓN ANUAL CON INGRESOS REALES
// ═══════════════════════════════════════════════════════

export type MonthProjection = {
  mes: string;
  mesIndex: number;
  ingresoTotal: number;
  gastoFijo: number;
  gastoVariable: number;
  gastoTotal: number;
  disponibilidad: number;
  saldoAcumulado: number;
  techoEstresado: number;
  superaTecho: boolean;
  enDeficit: boolean;
};

export type Proyecto = {
  nombre: string;
  monto: number;
  mes: number; // 0-11
};

export function generateYearProjection(
  stressPercent = 0,
  proyectos: Proyecto[] = [],
  gastoVariableGlobal?: number, // override slider
): MonthProjection[] {
  let saldoAcumulado = 0;

  return MESES.map((mes, i) => {
    const ingresoBase = INGRESOS_MES[i].total;
    const ingresoEstresado = ingresoBase * (1 - stressPercent / 100);

    const gastoFijo = PRESUPUESTO.gastoFijoMensual;

    // Variable = mock + proyectos asignados a este mes
    const proyectosMes = proyectos
      .filter((p) => p.mes === i)
      .reduce((s, p) => s + p.monto, 0);
    const gastoVariable =
      (gastoVariableGlobal ?? GASTO_VARIABLE_MOCK[i]) + proyectosMes;

    const gastoTotal = gastoFijo + gastoVariable;
    const disponibilidad = ingresoEstresado - gastoTotal;
    saldoAcumulado += disponibilidad;

    return {
      mes,
      mesIndex: i,
      ingresoTotal: ingresoEstresado,
      gastoFijo,
      gastoVariable,
      gastoTotal,
      disponibilidad,
      saldoAcumulado,
      techoEstresado: ingresoEstresado,
      superaTecho: gastoTotal > ingresoEstresado,
      enDeficit: disponibilidad < 0,
    };
  });
}

// ═══════════════════════════════════════════════════════
// 6. SEMÁFORO DE CONSUMO VARIABLE
// ═══════════════════════════════════════════════════════

export type SemaforoStatus = "verde" | "amarillo" | "rojo";

export function getVariableConsumption(gastoVariableActual: number) {
  const porcentaje =
    (gastoVariableActual / PRESUPUESTO.variableDisponible) * 100;
  let status: SemaforoStatus = "verde";
  let mensaje = "Operación normal";

  if (porcentaje > 95) {
    status = "rojo";
    mensaje = "BLOQUEADO — Presupuesto Variable Agotado";
  } else if (porcentaje >= 80) {
    status = "rojo";
    mensaje = "Riesgo de Sobregiro en Presupuesto Variable";
  } else if (porcentaje >= 51) {
    status = "amarillo";
    mensaje = "Precaución: Acercándose al límite de holgura";
  }

  return { porcentaje, status, mensaje, bloqueado: porcentaje > 100 };
}

// ═══════════════════════════════════════════════════════
// 7. KPI — MES ACTUAL (Marzo, index 2)
// ═══════════════════════════════════════════════════════

export function getKPIData() {
  const currentMonth = 2; // March
  const gastoVariableActual = GASTO_VARIABLE_MOCK[currentMonth];
  const { porcentaje, status, mensaje, bloqueado } =
    getVariableConsumption(gastoVariableActual);

  const ingresoMes = INGRESOS_MES[currentMonth].total;
  const gastoTotalMes = PRESUPUESTO.gastoFijoMensual + gastoVariableActual;
  const margenDisponible = PRESUPUESTO.variableDisponible - gastoVariableActual;
  const porcentajeUsoTotal = (gastoTotalMes / ingresoMes) * 100;
  const disponibilidadMes = ingresoMes - gastoTotalMes;

  return {
    gastoVariableActual,
    gastoFijoMensual: PRESUPUESTO.gastoFijoMensual,
    gastoTotalMes,
    ingresoMes,
    disponibilidadMes,
    margenVariableDisponible: margenDisponible,
    porcentajeVariable: porcentaje,
    porcentajeUsoTotal,
    semaforoStatus: status,
    semaforoMensaje: mensaje,
    bloqueado,
    alertasActivas: status === "rojo" ? 3 : status === "amarillo" ? 1 : 0,
  };
}

// ═══════════════════════════════════════════════════════
// 8. MOVIMIENTOS MOCK (para auditoría / excepciones)
// ═══════════════════════════════════════════════════════

export type MockMovimiento = {
  id: string;
  fecha: string;
  descripcion: string;
  unidad: string;
  monto: number;
  categoria: "Rígido" | "Flexible";
  estado: "Aprobado" | "Bloqueado" | "Pendiente" | "Aprobado_Con_Excepcion";
  fechaPagoEstimada: string;
};

export const MOCK_MOVIMIENTOS: MockMovimiento[] = [
  {
    id: "1",
    fecha: "2026-03-01",
    descripcion: "Starco - Aseo Domiciliario",
    unidad: "Dirección de Aseo",
    monto: 381_000_000,
    categoria: "Rígido",
    estado: "Aprobado",
    fechaPagoEstimada: "2026-04-10",
  },
  {
    id: "2",
    fecha: "2026-03-01",
    descripcion: "Remuneraciones Planta",
    unidad: "RRHH",
    monto: 318_000_000,
    categoria: "Rígido",
    estado: "Aprobado",
    fechaPagoEstimada: "2026-04-10",
  },
  {
    id: "3",
    fecha: "2026-03-05",
    descripcion: "Compra Equipamiento TI",
    unidad: "Informática",
    monto: 45_000_000,
    categoria: "Flexible",
    estado: "Bloqueado",
    fechaPagoEstimada: "2026-04-14",
  },
  {
    id: "4",
    fecha: "2026-03-08",
    descripcion: "Reparación Vehículos",
    unidad: "Operaciones",
    monto: 28_500_000,
    categoria: "Flexible",
    estado: "Aprobado_Con_Excepcion",
    fechaPagoEstimada: "2026-04-17",
  },
  {
    id: "5",
    fecha: "2026-03-10",
    descripcion: "Honorarios Marzo",
    unidad: "RRHH",
    monto: 310_000_000,
    categoria: "Rígido",
    estado: "Aprobado",
    fechaPagoEstimada: "2026-04-19",
  },
  {
    id: "6",
    fecha: "2026-03-12",
    descripcion: "Material Oficina",
    unidad: "Administración",
    monto: 12_300_000,
    categoria: "Flexible",
    estado: "Pendiente",
    fechaPagoEstimada: "2026-04-21",
  },
  {
    id: "7",
    fecha: "2026-03-15",
    descripcion: "Servicios Básicos CGE",
    unidad: "Finanzas",
    monto: 118_000_000,
    categoria: "Rígido",
    estado: "Aprobado",
    fechaPagoEstimada: "2026-04-24",
  },
  {
    id: "8",
    fecha: "2026-03-18",
    descripcion: "Mantención Semáforos Extra",
    unidad: "Tránsito",
    monto: 15_200_000,
    categoria: "Flexible",
    estado: "Bloqueado",
    fechaPagoEstimada: "2026-04-27",
  },
  {
    id: "9",
    fecha: "2026-03-20",
    descripcion: "Transferencia Corp. Municipal",
    unidad: "Finanzas",
    monto: 160_000_000,
    categoria: "Rígido",
    estado: "Aprobado_Con_Excepcion",
    fechaPagoEstimada: "2026-04-29",
  },
  {
    id: "10",
    fecha: "2026-03-22",
    descripcion: "Ecoverde - Áreas Verdes",
    unidad: "Medio Ambiente",
    monto: 61_338_595,
    categoria: "Rígido",
    estado: "Aprobado",
    fechaPagoEstimada: "2026-05-01",
  },
];
