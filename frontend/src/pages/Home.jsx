import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import issueService from '../services/issueService';

const STATS = [
  { key: 'totalIssues', label: 'Issues Reported', color: 'text-teal-light' },
  { key: 'resolvedIssues', label: 'Issues Resolved', color: 'text-success' },
  { key: 'registeredCitizens', label: 'Registered Citizens', color: 'text-blue-light' },
  { key: 'governmentOfficials', label: 'Government Officials', color: 'text-amber-light' },
];

const FEATURES = [
  {
    title: 'Instant Reporting',
    desc: 'Snap a photo, pin the location, and report in under 60 seconds. No bureaucracy, no forms — just action.',
    gradient: 'from-teal-500/20 to-teal-500/5',
    border: 'border-teal-500/20',
    glow: 'rgba(20,184,166,0.15)',
  },
  {
    title: 'Real-time Tracking',
    desc: 'Watch your issue move through the pipeline. Get notified at every stage as officials take action.',
    gradient: 'from-amber-500/20 to-amber-500/5',
    border: 'border-amber-500/20',
    glow: 'rgba(245,158,11,0.15)',
  },
  {
    title: 'Community Power',
    desc: 'Upvote issues that matter most. The community decides what gets fixed first through collective voice.',
    gradient: 'from-blue-500/20 to-blue-500/5',
    border: 'border-blue-500/20',
    glow: 'rgba(74,127,212,0.15)',
  },
  {
    title: 'Swift Resolution',
    desc: 'Government officials get a dedicated portal to manage, update and close issues with full audit trail.',
    gradient: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/20',
    glow: 'rgba(168,85,247,0.15)',
  },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Spot an Issue', desc: 'Notice something wrong in your neighborhood? Open CivicSpot and capture it.' },
  { step: '02', title: 'Report It', desc: 'Add details, upload photos, and drop a pin. Your report goes live instantly.' },
  { step: '03', title: 'Upvote Together', desc: 'Your neighbors see the issue and upvote it to push it up the priority list.' },
  { step: '04', title: 'Officials Act', desc: 'Government officials review high-priority issues and take action to fix them.' },
];

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [statsState, setStatsState] = useState({ status: 'loading', data: null });

  useEffect(() => {
    let active = true;

    const fetchStats = async () => {
      try {
        const response = await issueService.getPublicStats();
        if (active) {
          setStatsState({ status: 'ready', data: response.data });
        }
      } catch (error) {
        console.error('Error fetching homepage statistics:', error);
        if (active) {
          setStatsState({ status: 'error', data: null });
        }
      }
    };

    fetchStats();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-civic-950 relative overflow-x-hidden">

      {/* ── HERO ─────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-foreground/[0.06]">
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 18% 20%, rgba(20,184,166,0.14), transparent 38%), radial-gradient(ellipse at 88% 75%, rgba(74,127,212,0.12), transparent 36%)'
          }} />
        <div className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28 lg:py-32 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-teal-glow/25 bg-teal-glow/[0.08] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-light" />
              <span className="text-teal-light text-xs font-semibold tracking-[0.12em] uppercase">A clearer path to local change</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-foreground leading-[1.04] tracking-tight mb-7">
              Make your city
              <span className="block text-gradient mt-2">work better.</span>
            </h1>

            <p className="text-base sm:text-lg text-secondary max-w-xl leading-8 mb-9">
              Report local issues, follow their progress, and help your community focus on what needs attention.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/report"
                  className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5"
                  style={{ background: 'var(--primary-gradient)', boxShadow: '0 10px 30px rgba(20,184,166,0.2)' }}
                >
                  Report a local issue <span aria-hidden="true">→</span>
                </Link>
                <Link to="/issues"
                  className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-sm text-body border border-foreground/10 bg-foreground/[0.04] hover:bg-foreground/[0.08] hover:border-foreground/20 transition-all"
                >
                  Browse community issues
                </Link>
              </>
            ) : (
              <>
                <Link to="/register"
                  className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5"
                  style={{ background: 'var(--primary-gradient)', boxShadow: '0 10px 30px rgba(20,184,166,0.2)' }}
                >
                  Join your community <span aria-hidden="true">→</span>
                </Link>
                <Link to="/issues"
                  className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-sm text-body border border-foreground/10 bg-foreground/[0.04] hover:bg-foreground/[0.08] hover:border-foreground/20 transition-all"
                >
                  Explore reported issues
                </Link>
              </>
            )}
            </div>
            <p className="mt-6 text-xs text-muted">A simple way for residents and local teams to stay connected.</p>
          </div>

          <div className="relative max-w-xl w-full mx-auto lg:ml-auto">
            <div className="absolute -inset-6 rounded-[2rem] bg-teal-glow/[0.06] blur-2xl" />
            <div className="dark-surface relative rounded-3xl border border-foreground/10 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-5 border-b border-foreground/[0.07]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">CivicSpot</p>
                  <h2 className="text-lg font-display font-bold text-foreground mt-1">From report to resolution</h2>
                </div>
                <span className="text-xs text-teal-light border border-teal-glow/20 bg-teal-glow/[0.08] px-3 py-1.5 rounded-full">Community-led</span>
              </div>
              <div className="p-6 sm:p-8">
                <div className="space-y-0">
                  {[
                    { number: '01', title: 'Report the issue', detail: 'Add a description, location, and photo.', tone: 'bg-teal-glow/15' },
                    { number: '02', title: 'Build visibility', detail: 'Neighbors can find and support reports.', tone: 'bg-civic-400/15' },
                    { number: '03', title: 'Track progress', detail: 'See status updates from local officials.', tone: 'bg-amber-glow/15' },
                  ].map((step, index) => (
                    <div key={step.number} className="relative flex gap-4 pb-7 last:pb-0">
                      {index < 2 && <span className="absolute left-[17px] top-9 bottom-0 w-px bg-gradient-to-b from-foreground/20 to-foreground/[0.04]" />}
                      <span className={`relative z-10 w-9 h-9 shrink-0 rounded-xl ${step.tone} border border-foreground/10 flex items-center justify-center text-[11px] font-bold text-foreground`}>
                        {step.number}
                      </span>
                      <div className="pt-0.5">
                        <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                        <p className="text-xs text-muted leading-relaxed mt-1">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-5 border-t border-foreground/[0.07] flex items-center justify-between">
                  <span className="text-xs text-muted">Local insight. Visible progress.</span>
                  <Link to="/issues" className="text-xs font-semibold text-teal-light hover:text-foreground transition-colors">
                    See community reports <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAND ───────────────────────── */}
      <section className="relative py-12 md:py-16 border-b border-foreground/[0.06] bg-civic-900/35">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-foreground/[0.07] bg-foreground/[0.07]">
            {statsState.status === 'ready' ? (
              STATS.map(({ key, label, color }) => (
                <div key={label} className="text-center bg-civic-950/90 px-4 py-6 md:py-8 group">
                  <div className={`text-3xl md:text-4xl font-display font-extrabold mb-2 transition-transform group-hover:-translate-y-0.5 ${color}`}>
                    {statsState.data[key].toLocaleString()}
                  </div>
                  <div className="text-muted text-[10px] md:text-xs font-semibold uppercase tracking-[0.14em]">{label}</div>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-muted" role="status">
                {statsState.status === 'error'
                  ? 'Community statistics are currently unavailable.'
                  : 'Loading community statistics...'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────── */}
      <section className="relative py-20 md:py-28">
        <div className="absolute right-0 top-0 w-96 h-96 bg-teal-glow/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14 md:mb-16">
            <p className="text-teal-light font-semibold text-xs tracking-[0.18em] uppercase mb-4">Why CivicSpot</p>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-foreground mb-5">
              Better civic conversations.
            </h2>
            <p className="text-secondary text-lg max-w-xl mx-auto">
              Every feature is designed to close the gap between citizens and their local government.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES.map(({ title, desc, gradient, border }) => (
              <div key={title}
                className={`relative p-6 md:p-7 rounded-2xl border ${border} bg-gradient-to-br ${gradient} backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20`}
              >
                <span className="block w-8 h-1 rounded-full bg-teal-glow/70 mb-5" />
                <h3 className="text-lg font-display font-bold text-foreground mb-2">{title}</h3>
                <p className="text-secondary text-sm leading-6">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────── */}
      <section className="relative py-20 md:py-28 border-t border-foreground/[0.06]">
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-amber-glow/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14 md:mb-16">
            <p className="text-amber-light font-semibold text-xs tracking-[0.18em] uppercase mb-4">The Process</p>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-foreground mb-5">
              A simple path to action.
            </h2>
            <p className="text-secondary text-lg max-w-xl mx-auto">
              Four simple steps. Unlimited impact.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

            <div className="grid md:grid-cols-4 gap-8">
              {HOW_IT_WORKS.map(({ step, title, desc }) => (
                <div key={step} className="relative text-center group">
                  <div className="relative inline-flex">
                    <div className="w-14 h-14 rounded-2xl bg-civic-800 border border-foreground/10 flex flex-col items-center justify-center mx-auto mb-5 group-hover:border-teal-glow/40 group-hover:bg-teal-glow/[0.08] transition-all duration-300">
                      <span className="font-display text-sm font-bold text-teal-light">{step}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2">{title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────── */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="dark-surface relative rounded-3xl overflow-hidden px-6 py-12 md:px-12 md:py-16 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(20,184,166,0.12) 0%, rgba(10,17,32,0.9) 50%, rgba(245,158,11,0.08) 100%)',
              backgroundColor: '#0a1120',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 0 80px rgba(20,184,166,0.08), inset 0 1px 0 rgba(255,255,255,0.07)'
            }}
          >
            {/* Corner glows */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-teal-glow/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-glow/8 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 text-secondary text-sm mb-8">
                Join thousands of change-makers
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold text-foreground mb-5 leading-tight">
                Ready to fix your city?
              </h2>
              <p className="text-secondary text-lg max-w-xl mx-auto mb-10">
                Sign up in 30 seconds and report your first issue today.
                Your neighbors are already making a difference.
              </p>
              {!isAuthenticated && (
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/register"
                    className="inline-flex items-center gap-3 px-9 py-4 rounded-2xl font-bold text-base text-white"
                    style={{ background: 'var(--primary-gradient)', boxShadow: '0 0 50px rgba(20,184,166,0.4)' }}
                  >
                    Create Free Account →
                  </Link>
                  <Link to="/admin-login"
                    className="inline-flex items-center gap-3 px-9 py-4 rounded-2xl font-bold text-base text-amber-light border border-amber-glow/30 bg-amber-glow/8 hover:bg-amber-glow/15 transition-all"
                  >
                    Government Official?
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;