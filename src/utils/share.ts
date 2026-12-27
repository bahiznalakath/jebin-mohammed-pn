import { WEDDING_CONFIG } from '../config/weddingConfig';

export function getInvitationUrl(): string {
  if (WEDDING_CONFIG.sharing.publicUrl) {
    return WEDDING_CONFIG.sharing.publicUrl;
  }
  if (typeof window !== 'undefined' && window.location?.href) {
    return window.location.href;
  }
  return '';
}

export function buildWhatsAppShareUrl(url: string = getInvitationUrl()): string {
  const message = WEDDING_CONFIG.sharing.messageTemplate(url);
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export async function shareInvitation(): Promise<'native' | 'whatsapp'> {
  const url = getInvitationUrl();
  const text = WEDDING_CONFIG.sharing.messageTemplate(url);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: WEDDING_CONFIG.sharing.title,
        text,
        url,
      });
      return 'native';
    } catch (err) {
      // If the user explicitly cancelled the native share sheet, do not force-open WhatsApp
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'native';
      }
      // Otherwise fall back to WhatsApp share URL
    }
  }

  const waUrl = buildWhatsAppShareUrl(url);
  window.open(waUrl, '_blank', 'noopener,noreferrer');
  return 'whatsapp';
}
