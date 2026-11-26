import { useTranslation } from 'react-i18next'
import { ShellLogo } from '@/components/shell-logo'

// Left-hand brand panel for auth screens — warm rose + soft teal aurora
// for a shared household feel. Decorative only; hidden below `lg`.
export function AuthBrandPanel() {
  const { t } = useTranslation()

  return (
    <div
      className="relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between"
      style={{
        background:
          'linear-gradient(152deg, #5C2438 0%, #9B3D5C 46%, #2F6F66 120%)',
      }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="securo-aurora securo-aurora-1" />
        <div className="securo-aurora securo-aurora-2" />
        <div className="securo-aurora securo-aurora-3" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -end-28 -bottom-24 text-white/[0.07]"
        style={{ transform: 'rotate(-8deg)' }}
      >
        <ShellLogo size={640} />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(115% 90% at 78% 8%, transparent 42%, rgba(42, 18, 28, 0.42) 100%)',
        }}
      />

      <div className="relative flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
          <ShellLogo size={20} className="text-white" />
        </div>
        <span
          className="text-lg font-semibold tracking-tight"
          style={{ fontFamily: 'var(--app-display, Fraunces, Georgia, serif)' }}
        >
          {t('app.name')}
        </span>
      </div>

      <div className="relative max-w-md space-y-5">
        <h2
          className="text-[2.6rem] font-semibold leading-[1.08] tracking-tight"
          style={{ fontFamily: 'var(--app-display, Fraunces, Georgia, serif)' }}
        >
          {t('setup.brandTagline')}
        </h2>
        <p className="max-w-sm text-base leading-relaxed text-white/75">
          {t('setup.brandSubtitle')}
        </p>
        <div className="flex items-center gap-2.5 pt-1 text-xs font-medium text-white/55">
          <span>{t('setup.brandOpen')}</span>
          <span className="h-1 w-1 rounded-full bg-white/35" />
          <span>{t('setup.brandSelfHosted')}</span>
          <span className="h-1 w-1 rounded-full bg-white/35" />
          <span>{t('setup.brandPrivate')}</span>
        </div>
      </div>
    </div>
  )
}
