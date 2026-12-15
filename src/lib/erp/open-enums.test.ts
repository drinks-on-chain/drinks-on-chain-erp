import { describe, expect, it } from "vitest";
import { AuditEventSchema, DossierPreviewSchema } from "./open-enums";

describe("valores nuevos del backend que los mocks aún no conocen", () => {
  it("el expediente acepta el requisito de los teléfonos y otros desconocidos", () => {
    const preview = {
      ready: false,
      hashPreview: null,
      requirements: [
        { key: "BOTTLED", met: true, message: "El lote está embotellado" },
        { key: "NO_PENDING_DEVICE_RECORDS", met: false, message: "1 teléfono tiene registros sin enviar" },
        { key: "REQUISITO_FUTURO", met: true, message: "Cumplido" },
      ],
      pendingDevices: [],
      staleDevices: [],
    };
    expect(DossierPreviewSchema.parse(preview).requirements.map((r) => r.key)).toEqual([
      "BOTTLED",
      "NO_PENDING_DEVICE_RECORDS",
      "REQUISITO_FUTURO",
    ]);
    expect(DossierPreviewSchema.safeParse({ ...preview, requirements: [{ key: "BOTTLED" }] }).success).toBe(false);
  });

  it("la bitácora acepta los eventos de la app móvil", () => {
    const source = AuditEventSchema.shape.source;
    expect(source.safeParse({ app: "MOBILE", ip: null, deviceId: null }).success).toBe(true);
  });
});
