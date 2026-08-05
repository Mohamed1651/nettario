type AdVariant = 'leaderboard' | 'rectangle' | 'banner'

interface AdContainerProps {
  variant: AdVariant
  className?: string
}

const VARIANT_STYLES: Record<AdVariant, { dimensions: string; minHeight: string }> = {
  leaderboard: { dimensions: '728 × 90', minHeight: 'min-h-[90px]' },
  rectangle: { dimensions: '300 × 250', minHeight: 'min-h-[250px]' },
  banner: { dimensions: '336 × 280', minHeight: 'min-h-[120px]' },
}

/**
 * Visual placeholder for a Google AdSense slot. Swap the inner content for a real
 * <ins class="adsbygoogle"> unit (and load the adsbygoogle.js loader in index.html)
 * once an AdSense publisher ID is available.
 *
 * IMPORTANT: once real ad script loading is wired up here, gate it behind
 * `useCookieConsent()` from `lib/hooks/useCookieConsent` — the adsbygoogle.js
 * loader (and any personalized-ads request) must not run before the visitor
 * has consented. Also enable Google's own EEA/UK consent message in the
 * AdSense dashboard; this component's banner alone isn't sufficient for
 * AdSense's consent requirements.
 */
export default function AdContainer({ variant, className = '' }: AdContainerProps) {
  const { dimensions, minHeight } = VARIANT_STYLES[variant]

  return (
    <div
      className={`flex w-full items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-100/70 text-slate-400 ${minHeight} ${className}`}
      aria-label="Advertisement placeholder"
    >
      <div className="text-center text-xs font-medium uppercase tracking-wide">
        <p>Advertisement</p>
        <p className="mt-1 text-[11px] normal-case text-slate-400/80">{dimensions}</p>
      </div>
    </div>
  )
}
