import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import type { SiteCopy } from '../data/translations';
import type { Language, ServiceItem } from '../types';
import { buildWhatsAppUrl, getWhatsAppEnquiryMessage } from '../utils/serviceHelpers';

interface WhatsAppButtonProps {
  language: Language;
  copy: SiteCopy['whatsapp'];
  service?: ServiceItem;
  phoneNumberOverride?: string;
  variant?: 'default' | 'compact' | 'on-dark';
  fullWidth?: boolean;
  showNotice?: boolean;
}

export function WhatsAppButton({
  language,
  copy,
  service,
  phoneNumberOverride,
  variant = 'default',
  fullWidth = false,
  showNotice = true,
}: WhatsAppButtonProps) {
  const configuredPhone =
    phoneNumberOverride !== undefined ? phoneNumberOverride : BUSINESS_CONFIG.whatsappNumber;
  const message = getWhatsAppEnquiryMessage(language, service);
  const whatsappUrl = buildWhatsAppUrl(configuredPhone, message);

  const label = service ? copy.serviceButtonLabel : copy.defaultButtonLabel;
  const widthClass = fullWidth ? 'w-full text-center leading-snug' : 'whitespace-nowrap';
  const sizeClass =
    variant === 'compact'
      ? 'px-4 py-2.5 text-sm sm:text-[15px]'
      : fullWidth
        ? 'px-4 py-3 text-sm sm:text-[15px]'
        : 'px-4 sm:px-5 py-3 text-sm sm:text-base';

  if (!whatsappUrl) {
    const disabledStyle =
      variant === 'on-dark'
        ? 'bg-white/10 text-slate-200 border border-white/20'
        : 'bg-slate-100 text-slate-600 border border-slate-300';

    const noticeColor = variant === 'on-dark' ? 'text-orange-200' : 'text-slate-600';

    return (
      <div className={fullWidth ? 'w-full' : 'inline-flex flex-col items-start'}>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={`inline-flex items-center justify-center gap-2 font-semibold rounded-md cursor-not-allowed ${sizeClass} ${widthClass} ${disabledStyle}`}
        >
          <MessageCircle className="w-5 h-5 shrink-0 opacity-75" aria-hidden="true" />
          <span>{copy.unconfiguredButtonLabel}</span>
        </button>
        {showNotice && (
          <p className={`mt-2 text-xs sm:text-sm leading-snug ${noticeColor}`}>
            {copy.unconfiguredNotice}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={fullWidth ? 'w-full' : 'inline-flex flex-col items-start'}>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white font-semibold rounded-md transition-colors ${sizeClass} ${widthClass}`}
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    </div>
  );
}
