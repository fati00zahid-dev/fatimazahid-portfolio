import { useEffect, useMemo, useState } from 'react';
import { PROFILE, type ProjectItem } from '../data/portfolio';
import { ArrowUpRightIcon, CloseIcon, GithubIcon, SkillIcon } from './Icons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const COMMON_PATTERNS = [
  'password',
  '123456',
  '12345678',
  'qwerty',
  'admin',
  'letmein',
  'welcome',
  'iloveyou',
  'abc123',
  'pakistan',
  'cyber',
  '000000',
];

function formatCrackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return 'Instant';
  if (seconds < 1) return 'Under 1 second';
  if (seconds < 60) return `${Math.round(seconds)} sec`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} min`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hrs`;
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const years = days / 365.25;
  if (years < 1_000) return `${Math.round(years)} yrs`;
  if (years < 1_000_000) return `${(years / 1_000).toFixed(1)}k yrs`;
  if (years < 1_000_000_000) return `${(years / 1_000_000).toFixed(1)}M yrs`;
  return 'Centuries+';
}

function PasswordAnalyzerDemo() {
  const [value, setValue] = useState('S3cur!ty-First_2026');

  const analysis = useMemo(() => {
    const hasLower = /[a-z]/.test(value);
    const hasUpper = /[A-Z]/.test(value);
    const hasDigit = /\d/.test(value);
    const hasSymbol = /[^A-Za-z0-9]/.test(value);

    let pool = 0;
    if (hasLower) pool += 26;
    if (hasUpper) pool += 26;
    if (hasDigit) pool += 10;
    if (hasSymbol) pool += 32;

    const rawEntropy = pool > 0 && value.length > 0 ? value.length * Math.log2(pool) : 0;

    const lower = value.toLowerCase();
    const matchedPatterns = COMMON_PATTERNS.filter((p) => lower.includes(p));
    const hasRepeat = /(.)\1{2,}/.test(value);
    const hasSequence = /(?:012|123|234|345|456|567|678|789|abc|bcd|cde|xyz)/i.test(value);

    const warnings: string[] = [];
    if (matchedPatterns.length > 0) {
      warnings.push(`Contains common pattern: "${matchedPatterns[0]}"`);
    }
    if (hasRepeat) warnings.push('Repeated consecutive characters detected');
    if (hasSequence) warnings.push('Predictable sequential run detected');
    if (value.length > 0 && value.length < 12) warnings.push('Consider 12+ characters for stronger resilience');

    const penalty = matchedPatterns.length * 18 + (hasRepeat ? 8 : 0) + (hasSequence ? 8 : 0);
    const effectiveEntropy = Math.max(0, Math.round(rawEntropy - penalty));

    let label = 'Enter a sample';
    let barColor = 'bg-[#1E293B]';
    let pct = 0;
    if (value.length > 0) {
      if (effectiveEntropy < 32) {
        label = 'Weak';
        barColor = 'bg-rose-400';
        pct = 24;
      } else if (effectiveEntropy < 52) {
        label = 'Fair';
        barColor = 'bg-amber-400';
        pct = 50;
      } else if (effectiveEntropy < 75) {
        label = 'Strong';
        barColor = 'bg-[#38BDF8]';
        pct = 78;
      } else {
        label = 'Very Strong';
        barColor = 'bg-[#00A8FF]';
        pct = 100;
      }
    }

    // Offline fast hash estimate ~ 1e10 guesses/sec, average half keyspace
    const combinations = effectiveEntropy > 0 ? Math.pow(2, effectiveEntropy) : 0;
    const offlineTime = formatCrackTime(combinations / (2 * 1e10));
    const onlineTime = formatCrackTime(combinations / (2 * 100));

    return {
      hasLower,
      hasUpper,
      hasDigit,
      hasSymbol,
      pool,
      effectiveEntropy,
      label,
      barColor,
      pct,
      warnings,
      offlineTime,
      onlineTime,
    };
  }, [value]);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="pw-sample" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
          Test a sample password (do not enter a real password)
        </label>
        <input
          id="pw-sample"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a test string..."
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-xl bg-[#0D1117] border border-[#1E293B] focus:border-[#00A8FF] px-3.5 py-2.5 text-sm font-mono text-[#F1F5F9] placeholder:text-[#64748B] outline-none transition-colors"
        />
      </div>

      <div className="rounded-xl bg-[#0D1117]/80 border border-[#1E293B] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#94A3B8]">Estimated Strength</span>
          <span className="font-semibold text-[#F1F5F9]">
            {analysis.label}{' '}
            <span className="font-mono text-[#38BDF8] font-normal">({analysis.effectiveEntropy} bits)</span>
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#1E293B] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${analysis.barColor}`}
            style={{ width: `${analysis.pct}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
          <div className="rounded-lg bg-[#131922] border border-[#1E293B] px-3 py-2">
            <div className="text-[#94A3B8]">Charset Pool</div>
            <div className="font-mono text-[#F1F5F9] mt-0.5">{analysis.pool} chars</div>
          </div>
          <div className="rounded-lg bg-[#131922] border border-[#1E293B] px-3 py-2">
            <div className="text-[#94A3B8]">Offline (10B/s)</div>
            <div className="font-mono text-[#F1F5F9] mt-0.5">{analysis.offlineTime}</div>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-lg bg-[#131922] border border-[#1E293B] px-3 py-2">
            <div className="text-[#94A3B8]">Throttled Online</div>
            <div className="font-mono text-[#F1F5F9] mt-0.5">{analysis.onlineTime}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {[
            ['Lowercase', analysis.hasLower],
            ['Uppercase', analysis.hasUpper],
            ['Digits', analysis.hasDigit],
            ['Symbols', analysis.hasSymbol],
          ].map(([label, ok]) => (
            <span
              key={label as string}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono border ${
                ok
                  ? 'border-[#00A8FF]/40 bg-[#00A8FF]/10 text-[#38BDF8]'
                  : 'border-[#1E293B] bg-[#131922] text-[#64748B]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${ok ? 'bg-[#38BDF8]' : 'bg-[#475569]'}`} />
              {label as string}
            </span>
          ))}
        </div>

        {analysis.warnings.length > 0 && (
          <ul className="space-y-1 pt-1 text-xs text-amber-300/90">
            {analysis.warnings.map((w) => (
              <li key={w} className="flex items-start gap-2">
                <span aria-hidden="true">•</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function transformCipher(
  text: string,
  cipher: 'caesar' | 'vigenere',
  mode: 'encrypt' | 'decrypt',
  shift: number,
  keyword: string
): string {
  const cleanKey = keyword.toUpperCase().replace(/[^A-Z]/g, '') || 'A';
  let keyIdx = 0;

  return text
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      const isUpper = code >= 65 && code <= 90;
      const isLower = code >= 97 && code <= 122;
      if (!isUpper && !isLower) return ch;

      const base = isUpper ? 65 : 97;
      const step =
        cipher === 'caesar'
          ? shift
          : cleanKey.charCodeAt(keyIdx++ % cleanKey.length) - 65;
      const delta = mode === 'encrypt' ? step : -step;
      const next = ((code - base + delta) % 26 + 26) % 26;
      return String.fromCharCode(base + next);
    })
    .join('');
}

function CipherDemo() {
  const [cipher, setCipher] = useState<'caesar' | 'vigenere'>('caesar');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [shift, setShift] = useState(7);
  const [keyword, setKeyword] = useState('SHIELD');
  const [input, setInput] = useState('Privacy begins with resilient code.');

  const output = useMemo(
    () => transformCipher(input, cipher, mode, shift, keyword),
    [input, cipher, mode, shift, keyword]
  );

  const topFreq = useMemo(() => {
    const counts: Record<string, number> = {};
    let total = 0;
    for (const ch of output.toUpperCase()) {
      if (ch >= 'A' && ch <= 'Z') {
        counts[ch] = (counts[ch] ?? 0) + 1;
        total++;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([letter, count]) => ({
        letter,
        count,
        pct: total > 0 ? Math.round((count / total) * 100) : 0,
      }));
  }, [output]);

  const maxCount = topFreq[0]?.count ?? 1;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-[#1E293B] bg-[#0D1117] p-0.5">
          {(['caesar', 'vigenere'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCipher(c)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                cipher === c ? 'bg-[#00A8FF]/20 text-[#38BDF8]' : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              {c === 'vigenere' ? 'Vigenère' : 'Caesar'}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-lg border border-[#1E293B] bg-[#0D1117] p-0.5">
          {(['encrypt', 'decrypt'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                mode === m ? 'bg-[#00A8FF]/20 text-[#38BDF8]' : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {cipher === 'caesar' ? (
          <label className="ml-auto flex items-center gap-2 text-xs text-[#94A3B8]">
            <span>Shift</span>
            <input
              type="range"
              min={1}
              max={25}
              value={shift}
              onChange={(e) => setShift(Number(e.target.value))}
              className="accent-[#00A8FF] w-24"
            />
            <span className="font-mono text-[#38BDF8] w-5 text-right">{shift}</span>
          </label>
        ) : (
          <label className="ml-auto flex items-center gap-2 text-xs text-[#94A3B8]">
            <span>Key</span>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              maxLength={16}
              className="w-28 rounded-lg bg-[#0D1117] border border-[#1E293B] focus:border-[#00A8FF] px-2.5 py-1 font-mono text-xs text-[#F1F5F9] uppercase outline-none"
            />
          </label>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="cipher-in" className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
            Input Text
          </label>
          <textarea
            id="cipher-in"
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl bg-[#0D1117] border border-[#1E293B] focus:border-[#00A8FF] p-3 text-sm text-[#F1F5F9] outline-none resize-none"
          />
        </div>
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
            Output ({mode === 'encrypt' ? 'Ciphertext' : 'Plaintext'})
          </div>
          <div className="w-full min-h-[86px] rounded-xl bg-[#0D1117] border border-[#00A8FF]/30 p-3 text-sm font-mono text-[#38BDF8] break-words">
            {output || <span className="text-[#64748B]">—</span>}
          </div>
        </div>
      </div>

      {topFreq.length > 0 && (
        <div className="rounded-xl bg-[#0D1117]/80 border border-[#1E293B] p-3.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-2.5">
            Top Output Letter Frequencies
          </div>
          <div className="grid grid-cols-8 gap-2 items-end h-16">
            {topFreq.map((item) => (
              <div key={item.letter} className="flex flex-col items-center gap-1 h-full justify-end">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-[#00A8FF]/60 to-[#38BDF8] transition-all duration-300"
                  style={{ height: `${Math.max(14, (item.count / maxCount) * 100)}%` }}
                  title={`${item.letter}: ${item.count} (${item.pct}%)`}
                />
                <span className="text-[11px] font-mono text-[#F1F5F9]">{item.letter}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const SAMPLE_PORTS = [
  { port: 22, service: 'SSH', state: 'open', note: 'Remote shell access (key-auth recommended)' },
  { port: 53, service: 'DNS', state: 'open', note: 'Local resolver / gateway lookup' },
  { port: 80, service: 'HTTP', state: 'open', note: 'Unencrypted web admin interface' },
  { port: 443, service: 'HTTPS', state: 'open', note: 'TLS-encrypted web interface' },
  { port: 3306, service: 'MySQL', state: 'closed', note: 'Connection refused' },
  { port: 8080, service: 'HTTP-Alt', state: 'filtered', note: 'No response within socket timeout' },
] as const;

function PortScannerDemo() {
  const [target, setTarget] = useState('192.168.1.1');
  const [revealedCount, setRevealedCount] = useState<number>(SAMPLE_PORTS.length);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    if (!scanning) return;
    if (revealedCount >= SAMPLE_PORTS.length) {
      setScanning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setRevealedCount((c) => c + 1);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [scanning, revealedCount]);

  const runSample = () => {
    setRevealedCount(0);
    setScanning(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex-1 min-w-[180px]">
          <label htmlFor="scan-target" className="sr-only">
            Sample local host
          </label>
          <select
            id="scan-target"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-full rounded-xl bg-[#0D1117] border border-[#1E293B] focus:border-[#00A8FF] px-3 py-2 text-xs font-mono text-[#F1F5F9] outline-none"
          >
            <option value="192.168.1.1">192.168.1.1 (Sample Lab Gateway)</option>
            <option value="127.0.0.1">127.0.0.1 (Sample Loopback Host)</option>
            <option value="192.168.1.24">192.168.1.24 (Sample Linux VM)</option>
          </select>
        </div>
        <button
          type="button"
          onClick={runSample}
          disabled={scanning}
          className="rounded-xl bg-[#00A8FF] hover:bg-[#38BDF8] disabled:opacity-60 text-[#0D1117] font-semibold text-xs px-4 py-2 transition-colors cursor-pointer"
        >
          {scanning ? 'Probing…' : 'Run Sample Scan'}
        </button>
      </div>

      <div className="rounded-xl bg-[#0D1117] border border-[#1E293B] overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#1E293B] bg-[#131922]/70 text-[11px] font-mono text-[#94A3B8]">
          <span>$ python3 scanner.py --host {target} --common</span>
          <span className="text-[#38BDF8]">SIMULATED</span>
        </div>
        <div className="divide-y divide-[#1E293B]/70 font-mono text-xs">
          {SAMPLE_PORTS.slice(0, revealedCount).map((row) => (
            <div key={row.port} className="grid grid-cols-12 gap-2 px-3.5 py-2 items-center">
              <span className="col-span-3 sm:col-span-2 text-[#F1F5F9]">{row.port}/tcp</span>
              <span
                className={`col-span-3 sm:col-span-2 uppercase text-[11px] ${
                  row.state === 'open'
                    ? 'text-[#38BDF8]'
                    : row.state === 'filtered'
                    ? 'text-amber-300'
                    : 'text-[#64748B]'
                }`}
              >
                {row.state}
              </span>
              <span className="col-span-6 sm:col-span-2 text-[#94A3B8]">{row.service}</span>
              <span className="hidden sm:block sm:col-span-6 text-[#94A3B8] truncate font-sans text-xs">
                {row.note}
              </span>
            </div>
          ))}
          {scanning && (
            <div className="px-3.5 py-2 text-[#38BDF8] text-[11px]">
              connect_ex() probing next TCP port…
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const SAMPLE_URLS = [
  { label: 'Suspicious login', value: 'http://secure-login.paypa1-verify.example.top/account@update' },
  { label: 'IP-literal link', value: 'http://198.51.100.14/reset-password?urgent=1' },
  { label: 'Clean HTTPS', value: 'https://fatimazahid.github.io/projects' },
];

function PhishingInspectorDemo() {
  const [rawUrl, setRawUrl] = useState(SAMPLE_URLS[0].value);

  const report = useMemo(() => {
    const trimmed = rawUrl.trim();
    if (!trimmed) return { valid: false, flags: [] as string[], host: '', protocol: '', path: '' };

    try {
      const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
      const parsed = new URL(normalized);
      const flags: string[] = [];
      const host = parsed.hostname.toLowerCase();

      if (parsed.protocol !== 'https:') {
        flags.push('Uses unencrypted HTTP instead of HTTPS.');
      }
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
        flags.push('Hostname is a raw IP address rather than a named domain.');
      }
      if (trimmed.includes('@')) {
        flags.push('Contains "@" character, sometimes abused to obscure the true destination.');
      }
      if (host.includes('xn--')) {
        flags.push('Uses Punycode (xn--), which can conceal lookalike international characters.');
      }
      const dotCount = host.split('.').length - 1;
      if (dotCount >= 3) {
        flags.push(`Deep subdomain chain (${dotCount} dots) may disguise the root domain.`);
      }
      if ((host.match(/-/g) ?? []).length >= 2) {
        flags.push('Multiple hyphens in hostname — a common spoofed-domain trait.');
      }
      if (/(paypa1|micr0soft|g00gle|amaz0n|verify|login|secure|urgent)/i.test(host)) {
        flags.push('Hostname contains urgency/credential keywords or digit-substituted brand text.');
      }
      if (/\.(top|xyz|click|zip|tk|gq)$/i.test(host)) {
        flags.push('Uses a low-cost TLD frequently seen in disposable phishing campaigns.');
      }

      return {
        valid: true,
        flags,
        host,
        protocol: parsed.protocol.replace(':', '').toUpperCase(),
        path: parsed.pathname + parsed.search,
      };
    } catch {
      return { valid: false, flags: ['Unable to parse URL structure.'], host: '', protocol: '', path: '' };
    }
  }, [rawUrl]);

  const riskLabel = !report.valid
    ? 'Invalid URL'
    : report.flags.length === 0
    ? 'No obvious heuristic flags'
    : report.flags.length <= 2
    ? 'Review with caution'
    : 'High suspicion (multiple flags)';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {SAMPLE_URLS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setRawUrl(s.value)}
            className={`rounded-full px-3 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
              rawUrl === s.value
                ? 'border-[#00A8FF]/50 bg-[#00A8FF]/15 text-[#38BDF8]'
                : 'border-[#1E293B] bg-[#0D1117] text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="url-inspect" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
          URL to inspect (parsed locally only)
        </label>
        <input
          id="url-inspect"
          type="text"
          value={rawUrl}
          onChange={(e) => setRawUrl(e.target.value)}
          spellCheck={false}
          className="w-full rounded-xl bg-[#0D1117] border border-[#1E293B] focus:border-[#00A8FF] px-3.5 py-2.5 text-xs font-mono text-[#F1F5F9] outline-none"
        />
      </div>

      <div className="rounded-xl bg-[#0D1117]/85 border border-[#1E293B] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-[#94A3B8]">Heuristic Assessment</span>
          <span
            className={`font-semibold ${
              report.flags.length === 0 && report.valid
                ? 'text-[#38BDF8]'
                : report.flags.length <= 2
                ? 'text-amber-300'
                : 'text-rose-300'
            }`}
          >
            {riskLabel}
          </span>
        </div>

        {report.valid && (
          <div className="grid sm:grid-cols-3 gap-2 text-[11px] font-mono">
            <div className="rounded-lg bg-[#131922] border border-[#1E293B] px-2.5 py-2">
              <div className="text-[#64748B]">SCHEME</div>
              <div className="text-[#F1F5F9] mt-0.5">{report.protocol}</div>
            </div>
            <div className="sm:col-span-2 rounded-lg bg-[#131922] border border-[#1E293B] px-2.5 py-2">
              <div className="text-[#64748B]">HOSTNAME</div>
              <div className="text-[#F1F5F9] mt-0.5 truncate">{report.host}</div>
            </div>
          </div>
        )}

        {report.flags.length > 0 ? (
          <ul className="space-y-1.5 text-xs text-[#F1F5F9]/90">
            {report.flags.map((flag) => (
              <li key={flag} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-[#94A3B8]">
            Structure looks clean on basic checks. Always verify sender identity and context before entering credentials.
          </p>
        )}
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#06090E]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#131922] border border-[#00A8FF]/35 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9),0_0_40px_-14px_rgba(0,168,255,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-[#1E293B]">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#00A8FF]/10 border border-[#00A8FF]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
              <SkillIcon name={project.icon} className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
                <span>Project {project.index}</span>
                <span className="text-[#1E293B]">•</span>
                <span>{project.category}</span>
              </div>
              <h3 id="project-modal-title" className="text-lg sm:text-xl font-semibold text-[#F1F5F9] mt-1 leading-snug">
                {project.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-9 h-9 rounded-lg border border-[#1E293B] bg-[#0D1117] text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#00A8FF]/50 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#94A3B8]">{project.summary}</p>

          <div className="rounded-xl border border-[#1E293B] bg-[#0D1117]/45 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F1F5F9]">
                {project.previewLabel}
              </span>
              <span className="text-[11px] font-mono text-[#38BDF8]">Client-Side Demo</span>
            </div>

            {project.id === 'password-analyzer' && <PasswordAnalyzerDemo />}
            {project.id === 'cipher-encryptor' && <CipherDemo />}
            {project.id === 'port-scanner' && <PortScannerDemo />}
            {project.id === 'phishing-inspector' && <PhishingInspectorDemo />}

            <p className="mt-3.5 text-[11px] leading-relaxed text-[#64748B]">{project.previewNote}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {project.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-md border border-[#1E293B] bg-[#0D1117] px-2.5 py-1 text-[11px] font-mono text-[#94A3B8]"
                >
                  {area}
                </span>
              ))}
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#00A8FF]/40 bg-[#00A8FF]/10 hover:bg-[#00A8FF]/20 px-3.5 py-2 text-xs font-medium text-[#38BDF8] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View GitHub Profile</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
