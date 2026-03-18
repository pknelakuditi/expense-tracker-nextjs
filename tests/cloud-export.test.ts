import { describe, expect, it } from "vitest";
import {
  applyTemplateToSchedule,
  CLOUD_EXPORT_TEMPLATES,
  createQrMatrix,
  createShareableLink
} from "@/lib/cloud-export";

describe("cloud export helpers", () => {
  it("creates a stable-sized qr matrix", () => {
    const matrix = createQrMatrix("https://exports.agilefin.app/share/monthly-summary/token");

    expect(matrix).toHaveLength(17);
    expect(matrix.every((row) => row.length === 17)).toBe(true);
  });

  it("creates a shareable link containing the template id", () => {
    expect(createShareableLink("tax-report")).toContain("/tax-report/");
  });

  it("applies a template to the backup schedule", () => {
    const updated = applyTemplateToSchedule(
      {
        enabled: true,
        frequency: "weekly",
        destination: "dropbox",
        templateId: "monthly-summary",
        timeLabel: "Every Friday at 8:00 AM"
      },
      CLOUD_EXPORT_TEMPLATES[2]
    );

    expect(updated.destination).toBe("google-sheets");
    expect(updated.templateId).toBe("category-analysis");
  });
});
