import { z } from "zod";
import {
  AuditEventSchema as BaseAuditEventSchema,
  DossierPreviewSchema as BasePreviewSchema,
} from "@drinks-on-chain/mocks";

// Pendiente de mover a @drinks-on-chain/mocks: valores que el backend añade con la app móvil
// (`NO_PENDING_DEVICE_RECORDS` en el expediente y `MOBILE` en la bitácora). Se aceptan como texto:
// un valor que esta versión no conoce se muestra tal cual en lugar de tirar la pantalla.

const requirement = BasePreviewSchema.shape.requirements.element.extend({ key: z.string() });

export const DossierPreviewSchema = BasePreviewSchema.extend({ requirements: z.array(requirement) });
export type DossierPreview = z.infer<typeof DossierPreviewSchema>;

export const AuditEventSchema = BaseAuditEventSchema.extend({
  source: BaseAuditEventSchema.shape.source.extend({ app: z.string() }),
});
export type AuditEvent = z.infer<typeof AuditEventSchema>;
