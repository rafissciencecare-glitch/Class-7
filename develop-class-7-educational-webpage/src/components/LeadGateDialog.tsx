import { useState } from "react";
import { Download, ShieldCheck } from "lucide-react";
import { Modal } from "./Modal";
import { btn } from "./Button";
import { saveLead, validateLead, normalisePhone } from "@/lib/leads";

export type GateState = { key: string; label: string; url: string } | null;

type Props = {
  gate: GateState;
  onClose: () => void;
};

export function LeadGateDialog({ gate, onClose }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  const close = () => {
    setError(null);
    onClose();
  };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!gate) return;
    setError(null);
    const problem = validateLead(name, phone);
    if (problem) {
      setError(problem);
      return;
    }
    const cleanName = name.trim();
    const cleanPhone = normalisePhone(phone);
    saveLead({
      name: cleanName,
      phone: cleanPhone,
      resourceKey: gate.key,
      resourceLabel: gate.label,
      at: new Date().toISOString(),
    });
    window.open(gate.url, "_blank", "noopener,noreferrer");
    setName("");
    setPhone("");
    close();
  }

  return (
    <Modal
      open={!!gate}
      onClose={close}
      label="হ্যান্ড নোট ডাউনলোড করুন"
      className="card-cream max-w-md rounded-3xl p-6 sm:p-7"
    >
      <h2 className="font-bn pr-8 text-2xl font-bold text-inkdark">হ্যান্ড নোট ডাউনলোড করুন</h2>
      <p className="font-bn mt-2 text-[14px] leading-[1.8] text-inkdark/75">
        <span className="font-semibold text-inkdark">{gate?.label}</span> — নোটটি পেতে আপনার নাম ও
        মোবাইল নম্বরটি লিখুন। সাবমিট করলেই ডাউনলোড শুরু হবে।
      </p>

      <form onSubmit={onSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor="note-name" className="font-bn mb-1.5 block text-sm font-semibold text-inkdark">
            আপনার নাম
          </label>
          <input
            id="note-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="শিক্ষার্থী বা অভিভাবকের নাম"
            maxLength={100}
            autoComplete="name"
            className="h-12 w-full rounded-xl border border-inkdark/20 bg-white/80 px-3.5 font-bn text-[15px] text-inkdark outline-none transition placeholder:text-inkdark/40 focus:border-copper-deep focus:ring-2 focus:ring-copper/30"
          />
        </div>
        <div>
          <label htmlFor="note-phone" className="font-bn mb-1.5 block text-sm font-semibold text-inkdark">
            মোবাইল নম্বর
          </label>
          <input
            id="note-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^\d\u09E6-\u09EF+\-\s]/g, ""))}
            placeholder="01XXXXXXXXX"
            inputMode="tel"
            autoComplete="tel"
            maxLength={18}
            className="h-12 w-full rounded-xl border border-inkdark/20 bg-white/80 px-3.5 font-en text-[16px] tracking-wide text-inkdark outline-none transition placeholder:text-inkdark/40 focus:border-copper-deep focus:ring-2 focus:ring-copper/30"
          />
        </div>

        {error && (
          <p role="alert" className="font-bn text-sm font-semibold text-[#b3261e]">
            {error}
          </p>
        )}

        <button type="submit" className={btn("copper", "lg", "w-full")}>
          <Download size={18} /> ডাউনলোড করুন
        </button>
        <p className="font-bn flex items-center justify-center gap-1.5 text-center text-xs text-inkdark/60">
          <ShieldCheck size={14} className="text-copper-deep" /> আপনার তথ্য সুরক্ষিত থাকবে।
        </p>
      </form>
    </Modal>
  );
}
