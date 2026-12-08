
import { useState } from "react";
import ModalLayout from "../layouts/ModalLayout";

export interface ConfrimMoadlProps {
  onConfirm: () => void;
  onCancel: () => void;
  text: string;
  critical: boolean;
  passcode: string;
}

const ConfirmModal = ({
  onConfirm,
  onCancel,
  text,
  critical,
  passcode,
}: ConfrimMoadlProps) => {
  const [userCode, setUserCode] = useState<string>("");
  return (
    <ModalLayout onClick={onCancel}>
      <div className="w-full min-w-0">
        <h2>{text}</h2>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-end">
          {critical && (
            <div className="w-full min-w-0 space-y-2 sm:flex-1">
              <label className="text-sm font-medium">
                Type "<span className="font-semibold">{passcode}</span>" to confirm
              </label>

              <input
                type="text"
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                placeholder="Enter confirmation passcode"
                className="w-full min-w-0 rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary"
                autoComplete="off"
              />
            </div>
          )}

          <div className="flex w-full gap-2 sm:w-auto">
            <button className="cancelButton flex-1 sm:flex-none" onClick={onCancel}>
              Cancel
            </button>
            <button
              className="bigButton flex-1 sm:flex-none"
              onClick={onConfirm}
              disabled={critical && passcode !== userCode}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </ModalLayout>
  );
};

export default ConfirmModal;
