import { useRef } from 'react';
import { useT } from '../i18n';
import { useViewer } from '../state/viewer';

/** Disclaimer and the BodyParts3D credit its CC BY 4.0 licence requires. */
export function Footer({ className = '' }: { className?: string }) {
  const { t } = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  // From the loaded model, so it changes when the new body has arrived.
  const note = useViewer((s) => s.meta?.note);
  return (
    <footer className={`text-[12px] leading-snug text-fog ${className}`}>
      {t('Educational only, not medical advice.')} {t('Model:')}{' '}
      <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noreferrer" className="link">
        BodyParts3D © DBCLS
      </a>
      ,{' '}
      <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className="link">
        CC BY 4.0
      </a>
      , {t('modified')}
      {note && `; ${t(note)}`}.
      <span className="block">
        © 2026 Miloš Milinkov ·{' '}
        <button type="button" className="link" onClick={() => dialog.current?.showModal()}>
          {t('Privacy and credits')}
        </button>
      </span>
      <dialog
        ref={dialog}
        aria-labelledby="privacy-title"
        onKeyDown={(e) => e.stopPropagation()}
        className="m-auto max-h-[85dvh] w-[min(480px,90vw)] overflow-y-auto rounded-panel border border-hairline-strong bg-vitrine p-5 text-left text-[14px] leading-relaxed text-ivory backdrop:bg-black/60"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="privacy-title" className="panel-title">{t('Privacy and credits')}</h2>
          <button type="button" className="btn-secondary" onClick={() => dialog.current?.close()}>{t('Close')}</button>
        </div>
        <div className="space-y-3">
          <p>{t('Searches and filters stay in this tab. Prime Mover uses no advertising, analytics or tracking cookies. Fonts and models load from this site.')}</p>
          <p>{t('Your browser remembers the theme and language (pm.settings) and the body and model detail (hwm.viewer) in local storage until you clear site data.')}</p>
          <p>
            {t('Cloudflare hosts this site. It processes requests, including IP addresses and requested URLs, to deliver and protect the site. URLs can include exercise and muscle names. Hosting logs may record these requests.')}{' '}
            <a className="link" href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">{t('Cloudflare privacy policy')}</a>
          </p>
          <p>
            {t('For privacy questions or requests to access, correct or delete personal data, contact Miloš Milinkov at')}{' '}
            <a className="link wrap-anywhere" href="mailto:milos300399@gmail.com">milos300399@gmail.com</a>.
            {' '}{t('You may also contact your local data protection authority.')}
          </p>
          <p className="border-t border-hairline pt-3">
            <span lang="en">BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.</span>{' '}
            {t('The model was simplified and supplemented with generated muscles. Female proportions were adjusted from the male body.')}
          </p>
          {import.meta.env.PROD && (
            <a className="link" href="/third-party-licenses.txt" target="_blank" rel="noreferrer">{t('Software and font licences')}</a>
          )}
        </div>
      </dialog>
    </footer>
  );
}
