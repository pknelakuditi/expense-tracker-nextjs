"use client";

import { CloudAutomationPanel } from "@/components/cloud-export/CloudAutomationPanel";
import { CloudDeliveryPanel } from "@/components/cloud-export/CloudDeliveryPanel";
import { CloudExportHeader } from "@/components/cloud-export/CloudExportHeader";
import { CloudLaunchPanel } from "@/components/cloud-export/CloudLaunchPanel";
import { CloudSidebar } from "@/components/cloud-export/CloudSidebar";
import { CloudTemplateSelector } from "@/components/cloud-export/CloudTemplateSelector";
import {
  createShareableLink,
  simulateCloudExport,
  type CloudExportProcessor,
  type CloudShareLinkFactory
} from "@/lib/cloud-export";
import { Expense } from "@/lib/types";
import { useCloudExportHub } from "@/hooks/useCloudExportHub";

type CloudExportHubProps = {
  expenses: Expense[];
  isOpen: boolean;
  onClose: () => void;
  processor?: CloudExportProcessor;
  shareLinkFactory?: CloudShareLinkFactory;
};

export const CloudExportHub = ({
  expenses,
  isOpen,
  onClose,
  processor = simulateCloudExport,
  shareLinkFactory = createShareableLink
}: CloudExportHubProps) => {
  const {
    selectedTemplate,
    selectedDestination,
    emailAddress,
    setEmailAddress,
    sheetName,
    setSheetName,
    shareLink,
    shareNotice,
    history,
    schedule,
    setSchedule,
    isProcessing,
    qrMatrix,
    totalExportValue,
    handleTemplateSelection,
    handleDestinationSelection,
    handleGenerateShareLink,
    handleLaunchExport
  } = useCloudExportHub({
    expenses,
    isOpen,
    processor,
    shareLinkFactory
  });

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Cloud export hub"
    >
      <div className="min-h-screen px-3 py-3 sm:px-6 sm:py-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-800 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_25%),linear-gradient(180deg,_#08111f_0%,_#0f172a_38%,_#111827_100%)] text-slate-100 shadow-2xl">
          <CloudExportHeader onClose={onClose} />

          <div className="grid gap-5 px-6 py-6 xl:grid-cols-[1.15fr_0.9fr]">
            <div className="space-y-5">
              <CloudTemplateSelector
                selectedTemplateId={selectedTemplate.id}
                onSelectTemplate={handleTemplateSelection}
              />

              <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
                <CloudDeliveryPanel
                  selectedDestination={selectedDestination}
                  emailAddress={emailAddress}
                  sheetName={sheetName}
                  shareLink={shareLink}
                  qrMatrix={qrMatrix}
                  onSelectDestination={handleDestinationSelection}
                  onEmailChange={setEmailAddress}
                  onSheetNameChange={setSheetName}
                  onGenerateShareLink={handleGenerateShareLink}
                />

                <CloudAutomationPanel
                  schedule={schedule}
                  selectedTemplateName={selectedTemplate.name}
                  onScheduleChange={(updater) => setSchedule((current) => updater(current))}
                />
              </div>

              <CloudLaunchPanel
                expenseCount={expenses.length}
                totalExportValue={totalExportValue}
                isProcessing={isProcessing}
                shareNotice={shareNotice}
                onLaunchExport={handleLaunchExport}
              />
            </div>

            <CloudSidebar
              selectedTemplateName={selectedTemplate.name}
              selectedDestination={selectedDestination}
              latestExpenseDate={expenses[0]?.date}
              history={history}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
