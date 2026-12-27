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

export function buildFacebookShareUrl(url: string = getInvitationUrl()): string {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

export async function copyInvitationLink(url: string = getInvitationUrl()): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Fallback below
  }
  return false;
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
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'native';
      }
    }
  }

  const waUrl = buildWhatsAppShareUrl(url);
  window.open(waUrl, '_blank', 'noopener,noreferrer');
  return 'whatsapp';
}
