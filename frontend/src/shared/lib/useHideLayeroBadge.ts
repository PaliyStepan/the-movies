import { useEffect } from 'react';

export default function useHideLayeroBadge() {
  useEffect(() => {
    const hideBadge = () => {
      const badge = document.getElementById('layero-badge');
      if (!badge) return;

      const parent = badge.parentElement;
      if (parent && parent.classList.contains('hide-badge')) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'hide-badge';

      badge.parentNode?.insertBefore(wrapper, badge);
      wrapper.appendChild(badge);
    };

    const timeoutId = setTimeout(hideBadge, 200);

    const observer = new MutationObserver(hideBadge);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);
}
