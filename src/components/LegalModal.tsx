import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { SiteCopy } from '../data/translations';
import type { LegalDocKey } from '../types';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  docs: SiteCopy['legalDocs'];
  closeLabel: string;
  onClose: () => void;
}

export function LegalModal({ docKey, docs, closeLabel, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [docKey, onClose]);

  if (!docKey) return null;

  const content = docs[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-white rounded-lg border border-slate-200 shadow-xl"
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
          <h2 id="legal-modal-title" className="text-xl font-bold text-[#0F2544]">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-[#0F2544] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-6 space-y-4 text-base text-slate-700 leading-relaxed">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="border-t border-slate-200 px-5 sm:px-6 py-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#0F2544] hover:bg-[#193863] text-white font-semibold text-sm rounded-md transition-colors cursor-pointer"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
