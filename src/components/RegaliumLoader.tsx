import { useEffect, useState } from 'react';

export default function RegaliumLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let hideTimer = 0;
    let removeTimer = 0;
    const started = Date.now();
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      const remaining = Math.max(0, 1250 - (Date.now() - started));
      hideTimer = window.setTimeout(() => setExiting(true), remaining);
      removeTimer = window.setTimeout(() => {
        setVisible(false);
        document.documentElement.classList.remove('regalium-is-loading');
      }, remaining + 650);
    };

    document.documentElement.classList.add('regalium-is-loading');
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const fallback = window.setTimeout(finish, 4500);

    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(fallback);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
      document.documentElement.classList.remove('regalium-is-loading');
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={exiting ? "regalium-loader is-hidden" : "regalium-loader"} role="status" aria-label="Loading Regalium">
      <div className="regalium-loader-mark">
        <svg viewBox="0 0 240 170" role="img" aria-hidden="true">
          <path className="loader-controller" d="M54 30c-14 0-24 9-29 25L9 103c-5 17 3 31 18 32 13 1 22-10 31-25l13-22c4-7 10-11 19-11h70c9 0 15 4 19 11l13 22c9 15 18 26 31 25 15-1 23-15 18-32l-16-48c-5-16-15-25-29-25h-9c-7 0-12 4-16 10l-4 7H83l-4-7c-4-6-9-10-16-10z"/>
          <path className="loader-controls" d="M45 65h25M57.5 52.5v25"/>
          <g className="loader-buttons"><circle cx="184" cy="59" r="5"/><circle cx="201" cy="72" r="5"/><circle cx="184" cy="85" r="5"/><circle cx="167" cy="72" r="5"/></g>
          <g className="loader-pills"><rect x="88" y="23" width="13" height="28" rx="6.5"/><rect x="108" y="19" width="13" height="32" rx="6.5"/><rect x="128" y="19" width="13" height="32" rx="6.5"/><rect x="148" y="23" width="13" height="28" rx="6.5"/></g>
          <path className="loader-crest" d="M103 78h36l17 20-17 19-9-8-10 15-12-7 11-19-16 7-10-8 10-19z"/>
          <path className="loader-pedestal" d="M91 132h58v22H91z"/>
          <path className="loader-pedestal-top" d="M84 126h72v7H84z"/>
        </svg>
      </div>
      <div className="regalium-loader-word">REGALIUM</div>
      <div className="regalium-loader-caption">PREPARING YOUR EXPERIENCE</div>
      <div className="regalium-loader-track"><span /></div>
    </div>
  );
}
