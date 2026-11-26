import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowDownLeft, ArrowUpRight, CreditCard, Landmark, Wallet } from 'lucide-react'
import type { Account, BankConnection } from '@/types'
import { AccountIcon, ConnectionLogo } from '@/components/account-icon'
import { formatAccountMask, getAccountName } from '@/lib/account-utils'
import { getAccountTypeConfig } from '@/lib/account-type-config'
import { getConnectionName } from '@/lib/connection-utils'
import { cardBrandLogoUrl } from '@/lib/card-brand'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/utils'

function isGenericPluggyLogo(url?: string | null): boolean {
  if (!url) return true
  const path = url.split('?')[0]
  const file = path.slice(path.lastIndexOf('/') + 1).toLowerCase()
  return file === '200.svg' || file === 'sandbox.svg'
}

function resolveBankLogo(connection: BankConnection, accounts: Account[]): string | null {
  if (!isGenericPluggyLogo(connection.logo_url)) return connection.logo_url
  for (const account of accounts) {
    if (account.institution_logo_url && !isGenericPluggyLogo(account.institution_logo_url)) {
      return account.institution_logo_url
    }
  }
  return connection.logo_url
}

type MaskFn = (value: string) => string

export function AccountsFlowSummary({
  income,
  expenses,
  currency,
  locale,
  mask,
  loading,
}: {
  income: number
  expenses: number
  currency: string
  locale: string
  mask: MaskFn
  loading?: boolean
}) {
  const { t } = useTranslation()
  const net = income - expenses

  if (loading) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-card/80 border border-border" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <FlowCard
        label={t('accounts.showcase.inflows')}
        value={mask(formatCurrency(income, currency, locale))}
        tone="income"
        icon={<ArrowDownLeft className="size-4" />}
      />
      <FlowCard
        label={t('accounts.showcase.outflows')}
        value={mask(formatCurrency(expenses, currency, locale))}
        tone="expense"
        icon={<ArrowUpRight className="size-4" />}
      />
      <FlowCard
        label={t('accounts.showcase.net')}
        value={mask(formatCurrency(net, currency, locale))}
        tone={net >= 0 ? 'income' : 'expense'}
        icon={<Wallet className="size-4" />}
      />
    </div>
  )
}

function FlowCard({
  label,
  value,
  tone,
  icon,
}: {
  label: string
  value: string
  tone: 'income' | 'expense'
  icon: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-border/70 bg-card p-5 shadow-sm',
        'before:pointer-events-none before:absolute before:inset-y-0 before:start-0 before:w-1',
        tone === 'income' ? 'before:bg-emerald-500' : 'before:bg-rose-500',
      )}
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        <span
          className={cn(
            'inline-flex size-7 items-center justify-center rounded-full',
            tone === 'income' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600',
          )}
        >
          {icon}
        </span>
        {label}
      </div>
      <p
        className={cn(
          'mt-3 text-2xl font-semibold tabular-nums tracking-tight',
          tone === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400',
        )}
        style={{ fontFamily: 'var(--app-display, Fraunces, Georgia, serif)' }}
      >
        {value}
      </p>
    </div>
  )
}

export function BankInstitutionCard({
  connection,
  accounts,
  currency,
  locale,
  mask,
  headerActions,
}: {
  connection: BankConnection
  accounts: Account[]
  currency: string
  locale: string
  mask: MaskFn
  headerActions?: React.ReactNode
}) {
  const { t } = useTranslation()
  const cashAccounts = accounts.filter((a) => a.type !== 'credit_card')
  const cards = accounts.filter((a) => a.type === 'credit_card')
  const cashTotal = cashAccounts.reduce((sum, a) => sum + Number(a.balance_primary ?? a.current_balance ?? 0), 0)
  const cardTotal = cards.reduce((sum, a) => sum + Number(a.balance_primary ?? a.current_balance ?? 0), 0)
  const multi = (connection.institutions?.length ?? 0) > 1

  return (
    <section className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 bg-gradient-to-br from-primary/[0.06] via-transparent to-[#2F6F66]/[0.05] px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-border/60">
            <ConnectionLogo
              logoUrl={multi ? null : resolveBankLogo(connection, accounts)}
              className="!h-12 !w-12 !rounded-xl"
            />
          </div>
          <div className="min-w-0">
            <h3
              className="truncate text-lg font-semibold tracking-tight text-foreground"
              style={{ fontFamily: 'var(--app-display, Fraunces, Georgia, serif)' }}
            >
              {getConnectionName(connection, t)}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {cashAccounts.length > 0 && (
                <span>
                  {t('accounts.showcase.cashTotal')}: {mask(formatCurrency(cashTotal, currency, locale))}
                </span>
              )}
              {cashAccounts.length > 0 && cards.length > 0 && <span className="mx-1.5 text-border">·</span>}
              {cards.length > 0 && (
                <span>
                  {t('accounts.showcase.cardsDue')}: {mask(formatCurrency(cardTotal, currency, locale))}
                </span>
              )}
            </p>
          </div>
        </div>
        {headerActions}
      </div>

      {cashAccounts.length > 0 && (
        <div className="divide-y divide-border/50">
          {cashAccounts.map((account) => (
            <CashAccountRow key={account.id} account={account} locale={locale} mask={mask} />
          ))}
        </div>
      )}

      {cards.length > 0 && (
        <div className="border-t border-border/60 bg-muted/20 px-5 py-4">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <CreditCard className="size-3.5" />
            {t('accounts.showcase.cardsByBank')}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {cards.map((card, index) => (
              <CreditCardVisual key={card.id} account={card} locale={locale} mask={mask} accent={index % 2 === 0 ? 'rose' : 'teal'} />
            ))}
          </div>
        </div>
      )}

      {accounts.length === 0 && (
        <div className="px-5 py-8 text-center text-sm text-muted-foreground">
          {t('accounts.noAccountsFound')}
        </div>
      )}
    </section>
  )
}

function CashAccountRow({
  account,
  locale,
  mask,
}: {
  account: Account
  locale: string
  mask: MaskFn
}) {
  const { t } = useTranslation()
  const balance = Number(account.current_balance)
  const maskLabel = formatAccountMask(account)

  return (
    <Link
      to={`/accounts/${account.id}`}
      className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-muted/40"
    >
      <AccountIcon account={account} size="lg" className="!rounded-xl" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{getAccountName(account)}</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Landmark className="size-3" />
          {t(getAccountTypeConfig(account.type).label)}
          {maskLabel && <span className="tabular-nums">· {maskLabel}</span>}
        </p>
      </div>
      <p className={cn('text-sm font-semibold tabular-nums', balance < 0 ? 'text-rose-500' : 'text-foreground')}>
        {mask(formatCurrency(balance, account.currency, locale))}
      </p>
    </Link>
  )
}

function CreditCardVisual({
  account,
  locale,
  mask,
  accent,
}: {
  account: Account
  locale: string
  mask: MaskFn
  accent: 'rose' | 'teal'
}) {
  const { t } = useTranslation()
  const due = Number(account.current_balance)
  const digits = formatAccountMask(account) || '••••'
  const gradient =
    accent === 'rose'
      ? 'linear-gradient(145deg, #5C2438 0%, #9B3D5C 55%, #2F6F66 140%)'
      : 'linear-gradient(145deg, #1F3F3C 0%, #2F6F66 50%, #9B3D5C 140%)'

  return (
    <Link
      to={`/accounts/${account.id}`}
      className="group relative block overflow-hidden rounded-2xl p-4 text-white shadow-md transition-transform hover:-translate-y-0.5"
      style={{ background: gradient, minHeight: 148 }}
    >
      <div className="pointer-events-none absolute -end-8 -top-10 size-32 rounded-full bg-white/10 blur-2xl" />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/65">
            {t('accounts.typeCreditCard')}
          </p>
          <p className="mt-1 truncate text-sm font-semibold">{getAccountName(account)}</p>
        </div>
        {(() => {
          const bankLogo = account.institution_logo_url && !isGenericPluggyLogo(account.institution_logo_url)
            ? account.institution_logo_url
            : null
          const brandLogo = cardBrandLogoUrl(account.card_brand)
          const logo = bankLogo || brandLogo
          return logo ? (
            <div className="flex items-center gap-1.5">
              {bankLogo && brandLogo && bankLogo !== brandLogo && (
                <div className="rounded-md bg-white/95 p-1 shadow-sm">
                  <img src={brandLogo} alt="" className="size-5 object-contain" />
                </div>
              )}
              <div className="rounded-lg bg-white/95 p-1 shadow-sm">
                <img src={logo} alt="" className="size-7 object-contain" />
              </div>
            </div>
          ) : (
            <CreditCard className="size-5 text-white/80" />
          )
        })()}
      </div>
      <p className="relative mt-6 font-mono text-sm tracking-[0.22em] text-white/85">{digits}</p>
      <div className="relative mt-3 flex items-end justify-between gap-2">
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-white/55">{t('accounts.balanceCreditCard')}</p>
          <p className="text-lg font-semibold tabular-nums">{mask(formatCurrency(due, account.currency, locale))}</p>
        </div>
        {account.available_credit != null && (
          <p className="text-right text-[10px] text-white/60">
            {t('accounts.availableCredit')}
            <br />
            <span className="font-medium text-white/90">
              {mask(formatCurrency(Number(account.available_credit), account.currency, locale))}
            </span>
          </p>
        )}
      </div>
    </Link>
  )
}
