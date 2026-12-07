import type { ReactNode } from 'react'
import type { StudioChartKind } from '../../../shared/studioCatalog'

export function renderStudioChart(kind: StudioChartKind): ReactNode {
  switch (kind) {
    case 'goal-rings':
      return <ChartGoalRings />
    case 'velocity-area':
      return <ChartVelocityArea />
    case 'ranked-bars':
      return <ChartRankedBars />
    case 'revenue-combo':
      return <ChartRevenueCombo />
    case 'activity-heatmap':
      return <ChartActivityHeatmap />
    case 'payouts-bars':
      return <ChartPayoutsBars />
    case 'conversion-funnel':
      return <ChartConversionFunnel />
    case 'hourly-heatmap':
      return <ChartHourlyHeatmap />
    case 'growth-line':
      return <ChartGrowthLine />
    case 'peak-days-calendar':
      return <ChartPeakDaysCalendar />
    case 'orders-volume':
      return <ChartOrdersVolume />
    case 'benchmark-radar':
      return <ChartBenchmarkRadar />
    case 'radial-gauge':
      return <ChartRadialGauge />
    case 'gross-net-revenue':
      return <ChartGrossNetRevenue />
    case 'cashflow-sankey':
      return <ChartCashflowSankey />
    case 'latency-scatter':
      return <ChartLatencyScatter />
    case 'health-gauge':
      return <ChartHealthGauge />
    case 'pipeline-bars':
      return <ChartPipelineBars />
    case 'weekly-activity':
      return <ChartWeeklyActivity />
  }
}

function ChartHeader({ title, value, delta, tone = 'lime' }: { title: string; value?: string; delta?: string; tone?: 'lime' | 'blue' | 'purple' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--sk-text-2)' }}>{title}</div>
        {value && <div style={{ fontSize: 18, fontWeight: 700, fontVariantNumeric: 'tabular-nums', marginTop: 1 }}>{value}</div>}
      </div>
      {delta && <span className={`sk-chip sk-chip-${tone}`} style={{ fontSize: 11 }}>{delta}</span>}
    </div>
  )
}

/** 1. Goal Rings Widget */
function ChartGoalRings() {
  const rings = [
    { label: 'Build', pct: 88, r: 44, color: '#3392ff' },
    { label: 'Ship', pct: 95, r: 33, color: '#10b981' },
    { label: 'Review', pct: 100, r: 22, color: '#a855f7' }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 16 }}>
      <svg width="108" height="108" viewBox="0 0 108 108" style={{ flexShrink: 0 }} aria-hidden="true">
        {rings.map((ring) => {
          const c = 2 * Math.PI * ring.r
          const offset = c * (1 - ring.pct / 100)
          return (
            <g key={ring.label} transform="rotate(-90 54 54)">
              <circle cx="54" cy="54" r={ring.r} fill="none" stroke="var(--sk-surface-3)" strokeWidth="7" />
              <circle cx="54" cy="54" r={ring.r} fill="none" stroke={ring.color} strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset} />
            </g>
          )
        })}
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>Daily Targets</div>
        {rings.map((r) => (
          <div key={r.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--sk-text-2)' }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: r.color }} />
              {r.label}
            </span>
            <span style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{r.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 2. Velocity Area Chart */
function ChartVelocityArea() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Net Revenue Velocity" value="$62,400" delta="+24.6% MoM" />
      <svg width="100%" height="96" viewBox="0 0 320 96" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="skAreaBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3392ff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#3392ff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[24, 48, 72].map((y) => (
          <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="var(--sk-border-subtle)" strokeDasharray="3 3" />
        ))}
        <path d="M0 78 C45 72, 70 58, 115 54 C160 50, 190 36, 235 28 C270 22, 295 16, 320 12 L320 96 L0 96 Z" fill="url(#skAreaBlue)" />
        <path d="M0 78 C45 72, 70 58, 115 54 C160 50, 190 36, 235 28 C270 22, 295 16, 320 12" fill="none" stroke="#3392ff" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="235" cy="28" r="4.5" fill="#ffffff" stroke="#3392ff" strokeWidth="2.5" />
      </svg>
    </div>
  )
}

/** 3. Ranked Bar List */
function ChartRankedBars() {
  const rows = [
    { label: 'Direct', val: '5,410', pct: 100, color: '#3392ff' },
    { label: 'GitHub', val: '3,820', pct: 71, color: '#6366f1' },
    { label: 'Search', val: '2,190', pct: 41, color: '#10b981' },
    { label: 'Social', val: '1,040', pct: 20, color: '#a855f7' }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 9 }}>
      <div style={{ fontSize: 13, fontWeight: 600 }}>Traffic Acquisition</div>
      {rows.map((r) => (
        <div key={r.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: 'var(--sk-text-2)', fontWeight: 500 }}>{r.label}</span>
            <span style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{r.val}</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: 'var(--sk-surface-3)', overflow: 'hidden' }}>
            <div style={{ width: `${r.pct}%`, height: '100%', borderRadius: 999, background: r.color }} />
          </div>
        </div>
      ))}
    </div>
  )
}

/** 4. Revenue Combo Chart (Bar + Line) */
function ChartRevenueCombo() {
  const bars = [
    { q: 'Q1', h: 40, y: 54 },
    { q: 'Q2', h: 56, y: 42 },
    { q: 'Q3', h: 72, y: 28 },
    { q: 'Q4', h: 88, y: 16 }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="ARR vs Gross Margin" value="$320k" delta="+38% YoY" />
      <svg width="100%" height="106" viewBox="0 0 320 106" aria-hidden="true">
        {bars.map((b, i) => {
          const x = 28 + i * 74
          return (
            <g key={b.q}>
              <rect x={x} y={90 - b.h} width="38" height={b.h} rx="6" fill={i === 3 ? '#3392ff' : 'var(--sk-surface-3)'} />
              <text x={x + 19} y="103" textAnchor="middle" fontSize="10" fill="var(--sk-text-3)">{b.q}</text>
            </g>
          )
        })}
        <path d="M47 54 L121 42 L195 28 L269 16" fill="none" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {bars.map((b, i) => (
          <circle key={b.q} cx={47 + i * 74} cy={b.y} r="3.8" fill="#10b981" stroke="var(--sk-surface)" strokeWidth="2" />
        ))}
      </svg>
    </div>
  )
}

/** 5. Activity Matrix Heatmap */
function ChartActivityHeatmap() {
  const palette = ['var(--sk-surface-3)', 'rgba(16,185,129,0.28)', 'rgba(16,185,129,0.52)', 'rgba(16,185,129,0.78)', '#10b981']
  const cells = Array.from({ length: 70 }, (_, i) => palette[(i * 7 + (i % 5) * 3) % palette.length])
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="1,840 commits across active workspaces" delta="Last 14w" tone="blue" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 4 }}>
        {cells.map((bg, idx) => (
          <span key={idx} style={{ aspectRatio: '1 / 1', borderRadius: 3, background: bg }} />
        ))}
      </div>
    </div>
  )
}

/** 6. Payouts Bar Chart */
function ChartPayoutsBars() {
  const months = [
    { m: 'Jan', h: 34 }, { m: 'Feb', h: 48 }, { m: 'Mar', h: 66 },
    { m: 'Apr', h: 52 }, { m: 'May', h: 86, peak: true }, { m: 'Jun', h: 72 }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Monthly Payouts" value="$31,920" delta="+16.2%" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', alignItems: 'end', gap: 8, height: 84 }}>
        {months.map((item) => (
          <div key={item.m} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, height: '100%', justifyContent: 'flex-end' }}>
            <div
              style={{
                width: '100%',
                height: `${item.h}%`,
                borderRadius: 6,
                background: item.peak ? 'var(--sk-btn-primary-bg)' : 'var(--sk-surface-3)',
                boxShadow: item.peak ? 'var(--sk-btn-primary-shadow)' : undefined
              }}
            />
            <span style={{ fontSize: 10.5, color: item.peak ? 'var(--sk-text)' : 'var(--sk-text-3)', fontWeight: item.peak ? 600 : 400 }}>{item.m}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 7. Conversion Funnel */
function ChartConversionFunnel() {
  const steps = [
    { label: 'Visits', pct: 100, color: '#3392ff' },
    { label: 'Installs', pct: 56, color: '#6366f1' },
    { label: 'Projects', pct: 34, color: '#8b5cf6' },
    { label: 'Pro', pct: 18, color: '#10b981' }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 13, fontWeight: 600 }}>Activation Funnel</div>
      {steps.map((s) => (
        <div key={s.label} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 42px', alignItems: 'center', gap: 8, fontSize: 12 }}>
          <span style={{ color: 'var(--sk-text-2)', fontWeight: 500 }}>{s.label}</span>
          <div style={{ height: 18, borderRadius: 6, background: 'var(--sk-surface-2)', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: `${s.pct}%`, height: '100%', borderRadius: 6, background: s.color }} />
          </div>
          <span style={{ textAlign: 'right', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{s.pct}%</span>
        </div>
      ))}
    </div>
  )
}

/** 8. Hourly Load Heatmap */
function ChartHourlyHeatmap() {
  const rows = ['Mon', 'Tue', 'Wed', 'Thu']
  const colors = ['var(--sk-surface-3)', 'rgba(51,146,255,0.28)', 'rgba(51,146,255,0.58)', '#3392ff', '#06b6d4']
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 7 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>Compute Intensity by Hour</span>
        <span style={{ fontSize: 11, color: 'var(--sk-text-3)' }}>UTC</span>
      </div>
      {rows.map((day, rIdx) => (
        <div key={day} style={{ display: 'grid', gridTemplateColumns: '32px repeat(8, 1fr)', gap: 4, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: 'var(--sk-text-3)' }}>{day}</span>
          {Array.from({ length: 8 }, (_, cIdx) => (
            <span key={cIdx} style={{ height: 18, borderRadius: 4, background: colors[(rIdx * 3 + cIdx * 2 + 1) % colors.length] }} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** 9. Growth Line Chart */
function ChartGrowthLine() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Recurring Revenue Curve" value="$184.2k" delta="+34.8% YoY" />
      <svg width="100%" height="92" viewBox="0 0 320 92" preserveAspectRatio="none" aria-hidden="true">
        {[22, 46, 70].map((y) => (
          <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="var(--sk-border-subtle)" />
        ))}
        <path d="M0 76 L64 68 L128 60 L192 52 L256 44 L320 38" fill="none" stroke="var(--sk-border-strong)" strokeWidth="1.6" strokeDasharray="4 4" />
        <path d="M0 72 C55 64, 95 48, 145 46 C195 44, 240 24, 320 10" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="320" cy="10" r="4" fill="#10b981" />
      </svg>
    </div>
  )
}

/** 10. Peak Days Calendar */
function ChartPeakDaysCalendar() {
  const intensities = [1, 2, 0, 3, 4, 2, 1, 2, 4, 3, 2, 1, 0, 2, 3, 4, 4, 3, 2, 1, 2]
  const bgMap = ['var(--sk-surface-3)', 'rgba(99,102,241,0.22)', 'rgba(99,102,241,0.45)', 'rgba(99,102,241,0.72)', '#6366f1']
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Most Active Days · December" delta="41,280 actions" tone="purple" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 5 }}>
        {intensities.map((lvl, idx) => (
          <span
            key={idx}
            style={{
              height: 24,
              borderRadius: 6,
              background: bgMap[lvl],
              color: lvl >= 3 ? '#ffffff' : 'var(--sk-text-2)',
              fontSize: 10.5,
              fontWeight: 600,
              fontVariantNumeric: 'tabular-nums',
              display: 'grid',
              placeItems: 'center'
            }}
          >
            {idx + 1}
          </span>
        ))}
      </div>
    </div>
  )
}

/** 11. Orders Volume Chart (BoardUI OrdersChartCard) */
function ChartOrdersVolume() {
  const bars = [42, 68, 54, 84, 96, 72, 62]
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Daily Checkouts" value="1,640" delta="+13.9%" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', alignItems: 'end', gap: 6, height: 80 }}>
        {bars.map((h, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
            <div style={{ width: '100%', height: `${h}%`, borderRadius: 5, background: idx === 4 ? '#3392ff' : 'rgba(51,146,255,0.28)' }} />
            <span style={{ fontSize: 10, color: 'var(--sk-text-3)' }}>{days[idx]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 12. Benchmark Radar Chart */
function ChartBenchmarkRadar() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
      <svg width="128" height="128" viewBox="0 0 128 128" style={{ flexShrink: 0 }} aria-hidden="true">
        {[46, 32, 18].map((r) => (
          <polygon
            key={r}
            points={`64,${64 - r} ${64 + r},64 64,${64 + r} ${64 - r},64`}
            fill="none"
            stroke="var(--sk-border)"
            strokeWidth="1"
          />
        ))}
        <line x1="64" y1="18" x2="64" y2="110" stroke="var(--sk-border-subtle)" />
        <line x1="18" y1="64" x2="110" y2="64" stroke="var(--sk-border-subtle)" />
        <polygon points="64,20 106,64 64,108 22,64" fill="rgba(51,146,255,0.24)" stroke="#3392ff" strokeWidth="2" />
        <circle cx="64" cy="20" r="3" fill="#3392ff" />
        <circle cx="106" cy="64" r="3" fill="#3392ff" />
        <circle cx="64" cy="108" r="3" fill="#3392ff" />
        <circle cx="22" cy="64" r="3" fill="#3392ff" />
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, fontSize: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>Engine Radar</div>
        {[['FPS', '98'], ['Bundle', '94'], ['Tests', '99'], ['Startup', '95']].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--sk-text-2)' }}>{k}</span>
            <span style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 13. Radial Quota Gauge */
function ChartRadialGauge() {
  const r = 44
  const c = 2 * Math.PI * r
  const arc = c * 0.75
  const filled = arc * 0.72
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={{ fontSize: 12.5, fontWeight: 600 }}>Build Minutes Used</div>
      <div style={{ position: 'relative', width: 112, height: 100, display: 'grid', placeItems: 'center' }}>
        <svg width="112" height="112" viewBox="0 0 112 112" style={{ transform: 'rotate(135deg)' }} aria-hidden="true">
          <circle cx="56" cy="56" r={r} fill="none" stroke="var(--sk-surface-3)" strokeWidth="9" strokeDasharray={`${arc} ${c}`} strokeLinecap="round" />
          <circle cx="56" cy="56" r={r} fill="none" stroke="#3392ff" strokeWidth="9" strokeDasharray={`${filled} ${c}`} strokeLinecap="round" />
        </svg>
        <div style={{ position: 'absolute', textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>72%</div>
          <div style={{ fontSize: 10.5, color: 'var(--sk-text-3)' }}>720 / 1,000m</div>
        </div>
      </div>
    </div>
  )
}

/** 14. Gross vs Net Revenue */
function ChartGrossNetRevenue() {
  const pairs = [
    { m: 'Sep', g: 64, n: 54 },
    { m: 'Oct', g: 76, n: 66 },
    { m: 'Nov', g: 84, n: 74 },
    { m: 'Dec', g: 98, n: 88 }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Gross vs Net Revenue" value="$368,000" delta="+21.5%" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, height: 86, alignItems: 'end' }}>
        {pairs.map((p) => (
          <div key={p.m} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, height: '100%', justifyContent: 'flex-end' }}>
            <div style={{ display: 'flex', alignItems: 'end', gap: 4, width: '100%', height: '100%', justifyContent: 'center' }}>
              <div style={{ width: 14, height: `${p.g}%`, borderRadius: 4, background: '#3392ff' }} />
              <div style={{ width: 14, height: `${p.n}%`, borderRadius: 4, background: '#10b981' }} />
            </div>
            <span style={{ fontSize: 10.5, color: 'var(--sk-text-3)' }}>{p.m}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 15. Cash-Flow Sankey */
function ChartCashflowSankey() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Treasury Flow Sankey" value="$368k" delta="Net 43%" tone="blue" />
      <svg width="100%" height="94" viewBox="0 0 360 94" aria-hidden="true">
        <rect x="0" y="8" width="12" height="78" rx="4" fill="#3392ff" />
        <path d="M12 22 C130 22, 180 18, 250 18" fill="none" stroke="rgba(99,102,241,0.55)" strokeWidth="24" />
        <path d="M12 46 C130 46, 180 48, 250 48" fill="none" stroke="rgba(6,182,212,0.55)" strokeWidth="12" />
        <path d="M12 68 C130 68, 180 74, 250 74" fill="none" stroke="rgba(16,185,129,0.65)" strokeWidth="22" />
        <rect x="250" y="6" width="10" height="24" rx="3" fill="#6366f1" />
        <rect x="250" y="42" width="10" height="12" rx="3" fill="#06b6d4" />
        <rect x="250" y="63" width="10" height="22" rx="3" fill="#10b981" />
        <text x="268" y="22" fontSize="11" fontWeight="600" fill="var(--sk-text)">R&amp;D $160k</text>
        <text x="268" y="52" fontSize="11" fontWeight="600" fill="var(--sk-text)">Cloud $48k</text>
        <text x="268" y="78" fontSize="11" fontWeight="600" fill="#10b981">Net $160k</text>
      </svg>
    </div>
  )
}

/** 16. Latency Scatter Plot */
function ChartLatencyScatter() {
  const pts = [
    [28, 72], [52, 64], [74, 58], [96, 70], [122, 50], [148, 44], [176, 56],
    [204, 38], [228, 30], [254, 46], [282, 26], [302, 34]
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Response Time vs Payload" delta="p95: 310ms" tone="blue" />
      <svg width="100%" height="96" viewBox="0 0 320 96" aria-hidden="true">
        {[24, 50, 76].map((y) => (
          <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="var(--sk-border-subtle)" />
        ))}
        <line x1="0" y1="34" x2="320" y2="34" stroke="#f59e0b" strokeDasharray="4 4" strokeWidth="1.2" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 5 : 3.5} fill={y < 34 ? '#f59e0b' : '#06b6d4'} fillOpacity="0.82" />
        ))}
      </svg>
    </div>
  )
}

/** 17. Health Score Gauge */
function ChartHealthGauge() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 12.5, fontWeight: 600 }}>System Health</span>
        <span className="sk-chip sk-chip-lime" style={{ fontSize: 10.5 }}>Optimal</span>
      </div>
      <div style={{ position: 'relative', width: 164, height: 84, display: 'flex', justifyContent: 'center' }}>
        <svg width="164" height="86" viewBox="0 0 164 86" aria-hidden="true">
          <path d="M16 76 A66 66 0 0 1 148 76" fill="none" stroke="var(--sk-surface-3)" strokeWidth="11" strokeLinecap="round" />
          <path d="M16 76 A66 66 0 0 1 146 68" fill="none" stroke="#10b981" strokeWidth="11" strokeLinecap="round" />
        </svg>
        <div style={{ position: 'absolute', bottom: 4, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>99</div>
          <div style={{ fontSize: 10.5, color: 'var(--sk-text-3)' }}>out of 100</div>
        </div>
      </div>
    </div>
  )
}

/** 18. Pipeline Stage Bars */
function ChartPipelineBars() {
  const stages = [
    { name: 'Discovery', pct: 38, color: '#3392ff' },
    { name: 'Demo', pct: 29, color: '#6366f1' },
    { name: 'Proposal', pct: 20, color: '#f59e0b' },
    { name: 'Closed', pct: 13, color: '#10b981' }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 11 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>Deal Pipeline</span>
        <span style={{ fontSize: 12, color: 'var(--sk-text-2)', fontVariantNumeric: 'tabular-nums' }}>$1.42M total</span>
      </div>
      <div style={{ display: 'flex', height: 14, borderRadius: 999, overflow: 'hidden', gap: 2 }}>
        {stages.map((s) => (
          <div key={s.name} style={{ width: `${s.pct}%`, background: s.color }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        {stages.map((s) => (
          <span key={s.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: 'var(--sk-text-2)' }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: s.color }} />
            {s.name} <strong style={{ color: 'var(--sk-text)' }}>{s.pct}%</strong>
          </span>
        ))}
      </div>
    </div>
  )
}

/** 19. Weekly Activity Bars */
function ChartWeeklyActivity() {
  const days = [
    { d: 'Mon', h: 44 }, { d: 'Tue', h: 68 }, { d: 'Wed', h: 58 },
    { d: 'Thu', h: 96, peak: true }, { d: 'Fri', h: 82 }, { d: 'Sat', h: 36 }, { d: 'Sun', h: 28 }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 14, borderRadius: 14 }}>
      <ChartHeader title="Weekly Output · Dec 1 – Dec 7" value="38,400" delta="events" tone="blue" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', alignItems: 'end', gap: 7, height: 82 }}>
        {days.map((item) => (
          <div key={item.d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
            <div
              style={{
                width: '100%',
                height: `${item.h}%`,
                borderRadius: 6,
                background: item.peak ? 'var(--sk-btn-primary-bg)' : 'var(--sk-surface-3)',
                boxShadow: item.peak ? 'var(--sk-btn-primary-shadow)' : undefined
              }}
            />
            <span style={{ fontSize: 10, color: item.peak ? 'var(--sk-text)' : 'var(--sk-text-3)', fontWeight: item.peak ? 600 : 400 }}>{item.d}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
