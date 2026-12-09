const SUSPICIOUS_PATTERNS: { pattern: RegExp; signal: string }[] = [
  {
    pattern: /(registration\s*fee|security\s*deposit|processing\s*fee|pay\s*to\s*apply|refundable\s*fee)/i,
    signal: 'Mentions upfront registration or processing fee (review signal)',
  },
  {
    pattern: /(whatsapp\s*only|telegram\s*only|guaranteed\s*job\s*in\s*24\s*hours)/i,
    signal: 'Unusual off-platform messaging or unrealistic guarantee phrasing',
  },
];

export function detectJobTrustSignals(text: string): string[] {
  return SUSPICIOUS_PATTERNS.filter((item) => item.pattern.test(text)).map(
    (item) => item.signal
  );
}
