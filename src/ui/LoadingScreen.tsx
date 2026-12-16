import { useT } from '../i18n';
import { useViewer } from '../state/viewer';

/** The loader reports file counts, not bytes. Keep the library usable during download and decoding. */
export function LoadingScreen() {
  const { t } = useT();
  const insets = useViewer((s) => s.insets);
  return (
    <div
      style={{ transform: `translate(calc(-50% + ${(insets.left - insets.right) / 2}px), calc(-50% + ${(insets.top - insets.bottom) / 2}px))` }}
      className="pointer-events-none absolute left-1/2 top-1/2 w-full max-w-xs"
      role="status"
    >
      <div className="px-4 text-center">
        <p className="latin hidden text-[28px] md:block leading-tight text-ivory" lang="la">Corpus humanum</p>
        <p className="mt-1 text-[14px] text-fog motion-safe:animate-pulse">{t('Loading the body model')}</p>
      </div>
    </div>
  );
}
