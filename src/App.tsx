import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import Index from "./pages/Index.tsx";
import Calendario from "./pages/Calendario.tsx";
import Solicitud from "./pages/Solicitud.tsx";
import Auditoria from "./pages/Auditoria.tsx";
import Excepciones from "./pages/Excepciones.tsx";
import Reporte from "./pages/Reporte.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/calendario" element={<Calendario />} />
            <Route path="/solicitud" element={<Solicitud />} />
            <Route path="/auditoria" element={<Auditoria />} />
            <Route path="/excepciones" element={<Excepciones />} />
            <Route path="/reporte" element={<Reporte />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
