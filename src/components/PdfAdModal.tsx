import { Download, FileText, X } from 'lucide-react';
import { sanitizeSafeUrl } from '../utils/validation';

interface PdfAdModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  pdfUrl: string;
  subtitle?: string;
}

export function PdfAdModal({ open, onClose, title, pdfUrl, subtitle }: PdfAdModalProps) {
  if (!open) return null;
  const safeUrl = sanitizeSafeUrl(pdfUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#183153]/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden flex flex-col border border-[#DDF2FF] shadow-[0_24px_60px_-20px_rgba(33,150,210,0.35)]">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#DDF2FF] bg-[#F0F9FF]/60">
          <div className="min-w-0">
            <h2 id="pdf-modal-title" className="text-base font-bold text-[#183153] truncate">
              {title}
            </h2>
            {subtitle && <p className="text-xs text-[#64748B] mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {safeUrl && (
              <a
                href={safeUrl}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg btn-blue-gradient whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#64748B] hover:bg-[#DDF2FF]/60 hover:text-[#183153] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F0F9FF] min-h-[60vh] overflow-hidden">
          {safeUrl ? (
            <object
              data={safeUrl}
              type="application/pdf"
              className="w-full h-full min-h-[60vh]"
              aria-label={title}
            >
              <div className="h-full min-h-[50vh] flex flex-col items-center justify-center p-8 text-center">
                <FileText className="w-12 h-12 text-[#2196D2] mb-3" />
                <p className="text-sm text-[#183153] mb-4 max-w-md">
                  Your browser cannot preview this PDF inline. Download the official class advertisement to view it in full quality.
                </p>
                <a
                  href={safeUrl}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-blue-gradient text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  Download Advertisement PDF
                </a>
              </div>
            </object>
          ) : (
            <div className="p-8 text-center text-sm text-[#64748B]">No valid PDF URL provided.</div>
          )}
        </div>
      </div>
    </div>
  );
}
