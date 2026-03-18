import { Card, Label } from "@/components/ui";
import {
  CLOUD_DESTINATION_ICONS,
  CLOUD_DESTINATION_LABELS
} from "@/lib/cloud-export";
import { CloudDestination } from "@/lib/types";

type CloudDeliveryPanelProps = {
  selectedDestination: CloudDestination;
  emailAddress: string;
  sheetName: string;
  shareLink: string;
  qrMatrix: boolean[][];
  onSelectDestination: (destination: CloudDestination) => void;
  onEmailChange: (value: string) => void;
  onSheetNameChange: (value: string) => void;
  onGenerateShareLink: () => Promise<void>;
};

export const CloudDeliveryPanel = ({
  selectedDestination,
  emailAddress,
  sheetName,
  shareLink,
  qrMatrix,
  onSelectDestination,
  onEmailChange,
  onSheetNameChange,
  onGenerateShareLink
}: CloudDeliveryPanelProps) => {
  return (
    <Card className="border-white/10 bg-white/5 text-white shadow-none">
      <h3 className="mb-4 text-lg font-semibold">Delivery Channel</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {(Object.keys(CLOUD_DESTINATION_LABELS) as CloudDestination[]).map((destination) => {
          const active = selectedDestination === destination;

          return (
            <button
              key={destination}
              type="button"
              onClick={() => onSelectDestination(destination)}
              className={`rounded-2xl border px-4 py-3 text-left transition ${
                active
                  ? "border-cyan-300/60 bg-cyan-400/10"
                  : "border-white/10 bg-slate-900/30 hover:border-white/20"
              }`}
            >
              <p className="text-sm font-semibold text-white">{CLOUD_DESTINATION_LABELS[destination]}</p>
              <p className="mt-1 text-xs text-slate-300">{CLOUD_DESTINATION_ICONS[destination]}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-4">
        {selectedDestination === "email" ? (
          <div>
            <Label htmlFor="cloud-email" text="Recipient Email" />
            <input
              id="cloud-email"
              type="email"
              value={emailAddress}
              onChange={(event) => onEmailChange(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
            />
          </div>
        ) : null}

        {selectedDestination === "google-sheets" ? (
          <div>
            <Label htmlFor="sheet-name" text="Google Sheet Name" />
            <input
              id="sheet-name"
              type="text"
              value={sheetName}
              onChange={(event) => onSheetNameChange(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
            />
          </div>
        ) : null}

        {selectedDestination === "share-link" ? (
          <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Secure Share Link</p>
                <p className="mt-1 text-xs text-slate-300">Generate a private review link with QR access.</p>
              </div>
              <button
                type="button"
                onClick={onGenerateShareLink}
                className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Generate Link
              </button>
            </div>
            {shareLink ? (
              <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_120px]">
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-cyan-100">
                  {shareLink}
                </div>
                <div className="grid h-[120px] grid-cols-[repeat(17,minmax(0,1fr))] gap-[2px] rounded-2xl border border-white/10 bg-white p-3">
                  {qrMatrix.flatMap((row, rowIndex) =>
                    row.map((cell, columnIndex) => (
                      <div
                        key={`${rowIndex}-${columnIndex}`}
                        className={cell ? "bg-slate-950" : "bg-white"}
                      />
                    ))
                  )}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
};
