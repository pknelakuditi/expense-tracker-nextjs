import { Card } from "@/components/ui";
import { CLOUD_DESTINATION_ICONS, CLOUD_EXPORT_TEMPLATES } from "@/lib/cloud-export";
import { CloudExportTemplate } from "@/lib/types";

type CloudTemplateSelectorProps = {
  selectedTemplateId: CloudExportTemplate["id"];
  onSelectTemplate: (template: CloudExportTemplate) => void;
};

export const CloudTemplateSelector = ({
  selectedTemplateId,
  onSelectTemplate
}: CloudTemplateSelectorProps) => {
  return (
    <Card className="border-white/10 bg-white/5 text-white shadow-none">
      <div className="grid gap-4 lg:grid-cols-3">
        {CLOUD_EXPORT_TEMPLATES.map((template) => {
          const active = template.id === selectedTemplateId;

          return (
            <button
              key={template.id}
              type="button"
              onClick={() => onSelectTemplate(template)}
              className={`rounded-3xl border p-4 text-left transition ${
                active
                  ? "border-cyan-300/60 bg-cyan-400/10"
                  : "border-white/10 bg-slate-900/40 hover:border-white/20"
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
                {CLOUD_DESTINATION_ICONS[template.destination]}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-white">{template.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{template.description}</p>
            </button>
          );
        })}
      </div>
    </Card>
  );
};
