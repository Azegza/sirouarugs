import { MessageCircle } from 'lucide-react';
import { useSite } from '../site';

/** Opens WhatsApp with a message ready to send. Shows nothing until the store's number is set. */
export default function WhatsAppLink({ message, className }: { message?: string; className: string }) {
  const { t, settings, path } = useSite();
  if (!settings.whatsapp) return null;
  const countClick = () => {
    navigator.sendBeacon?.('/api/whatsapp-click', new Blob([JSON.stringify({ path })], { type: 'application/json' }));
  };
  return (
    <a className={className} href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message ?? t.whatsappGeneral)}`} target="_blank" rel="noopener" onClick={countClick}>
      <MessageCircle className="h-5 w-5" aria-hidden />
      {t.whatsapp}
    </a>
  );
}
