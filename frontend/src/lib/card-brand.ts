/** Card network logos shown on credit-card tiles. */

const BRAND_LOGOS: Record<string, string> = {
  mastercard: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/mastercard.svg',
  visa: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/visa.svg',
  elo: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/elo.svg',
  amex: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/amex.svg',
  americanexpress: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/amex.svg',
  'american express': 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/amex.svg',
  hipercard: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/hipercard.svg',
  diners: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/diners.svg',
  dinersclub: 'https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@master/flat/diners.svg',
}

export function cardBrandLogoUrl(brand: string | null | undefined): string | null {
  if (!brand) return null
  const key = brand.trim().toLowerCase().replace(/[_\s]+/g, '')
  if (BRAND_LOGOS[key]) return BRAND_LOGOS[key]
  // Soft match: "MASTERCARD BLACK" → mastercard
  for (const [name, url] of Object.entries(BRAND_LOGOS)) {
    if (key.includes(name.replace(/\s/g, ''))) return url
  }
  return null
}

export function cardBrandLabel(brand: string | null | undefined): string | null {
  if (!brand) return null
  const cleaned = brand.trim()
  if (!cleaned) return null
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase()
}
