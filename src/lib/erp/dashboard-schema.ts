import { z } from "zod";
import { TraceDashboardSchema as BaseSchema } from "@drinks-on-chain/mocks";

// Pendiente de mover a @drinks-on-chain/mocks: tiempo en cuarentena de la uva sin dictamen final.
// Opcionales: los mocks actuales y un backend anterior no los envían.
const PendingPhytoSchema = BaseSchema.shape.pendingPhyto.element.extend({
  /** Inicio de la cuarentena sin resolver. */
  quarantinedSince: z.string().nullable().optional(),
  /** Horas completas en cuarentena, según el servidor. */
  quarantineHours: z.number().nullable().optional(),
  /** Superó el plazo de aviso de la bodega (`trazabilidad.fitosanitario.horasAvisoCuarentena`). */
  quarantineOverdue: z.boolean().optional(),
});

export const TraceDashboardSchema = BaseSchema.extend({ pendingPhyto: z.array(PendingPhytoSchema) });
export type TraceDashboard = z.infer<typeof TraceDashboardSchema>;
