import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export function ThankYouBanner({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 6000);
    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="greeting-banner" role="status">
      <CheckCircle2 size={20} aria-hidden="true" />
      <span>
        Thank you for using LinguaLink! Your translation is ready and saved to your history.
        We&rsquo;re glad to help you connect with the world.
      </span>
      <button className="close" onClick={onClose} aria-label="Dismiss thank-you message">
        <X size={16} />
      </button>
    </div>
  );
}
