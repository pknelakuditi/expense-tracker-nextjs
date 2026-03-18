"use client";

import { useEffect, useMemo, useState } from "react";
import {
  applyTemplateToSchedule,
  buildCloudTargetLabel,
  createQrMatrix,
  DEFAULT_CLOUD_EXPORT_SCHEDULE,
  type CloudExportProcessor,
  type CloudShareLinkFactory,
  CLOUD_EXPORT_TEMPLATES
} from "@/lib/cloud-export";
import {
  getStoredCloudExportHistory,
  getStoredCloudExportSchedule,
  setStoredCloudExportHistory,
  setStoredCloudExportSchedule
} from "@/lib/storage";
import {
  CloudDestination,
  CloudExportHistoryEntry,
  CloudExportSchedule,
  CloudExportTemplate,
  Expense
} from "@/lib/types";

type UseCloudExportHubArgs = {
  expenses: Expense[];
  isOpen: boolean;
  processor: CloudExportProcessor;
  shareLinkFactory: CloudShareLinkFactory;
};

export const useCloudExportHub = ({
  expenses,
  isOpen,
  processor,
  shareLinkFactory
}: UseCloudExportHubArgs) => {
  const [selectedTemplate, setSelectedTemplate] = useState<CloudExportTemplate>(CLOUD_EXPORT_TEMPLATES[0]);
  const [selectedDestination, setSelectedDestination] = useState<CloudDestination>(CLOUD_EXPORT_TEMPLATES[0].destination);
  const [emailAddress, setEmailAddress] = useState("finance-team@example.com");
  const [sheetName, setSheetName] = useState("Expense Control Tower");
  const [shareLink, setShareLink] = useState("");
  const [shareNotice, setShareNotice] = useState<string | null>(null);
  const [history, setHistory] = useState<CloudExportHistoryEntry[]>([]);
  const [schedule, setSchedule] = useState<CloudExportSchedule>(DEFAULT_CLOUD_EXPORT_SCHEDULE);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setHistory(getStoredCloudExportHistory());
    setSchedule(getStoredCloudExportSchedule());
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setStoredCloudExportHistory(history);
    }
  }, [history, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setStoredCloudExportSchedule(schedule);
    }
  }, [isOpen, schedule]);

  const qrMatrix = useMemo(() => (shareLink ? createQrMatrix(shareLink) : []), [shareLink]);
  const totalExportValue = useMemo(
    () => expenses.reduce((sum, expense) => sum + expense.amount, 0),
    [expenses]
  );

  const handleTemplateSelection = (template: CloudExportTemplate) => {
    setSelectedTemplate(template);
    setSelectedDestination(template.destination);
    setSchedule((current) => applyTemplateToSchedule(current, template));
  };

  const handleDestinationSelection = (destination: CloudDestination) => {
    setSelectedDestination(destination);
    setSchedule((current) => ({ ...current, destination }));
  };

  const handleGenerateShareLink = async () => {
    const link = shareLinkFactory(selectedTemplate.id);
    setShareLink(link);
    setShareNotice("Secure link generated for sharing.");

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(link);
    }
  };

  const handleLaunchExport = async () => {
    setIsProcessing(true);
    setShareNotice(null);

    try {
      const targetLabel = buildCloudTargetLabel({
        destination: selectedDestination,
        emailAddress,
        sheetName,
        shareLink
      });
      const entry = await processor({
        destination: selectedDestination,
        templateId: selectedTemplate.id,
        expenses,
        targetLabel
      });

      setHistory((current) => [entry, ...current].slice(0, 8));
      setShareNotice(`Cloud export queued for ${targetLabel}.`);
    } finally {
      setIsProcessing(false);
    }
  };

  return {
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
  };
};
