import { Link } from 'react-router-dom';
import {
  ArrowRight, MapPin, Camera, Bell, ShieldCheck, Clock, TrendingUp,
  FileText, UserCheck, Wrench, CheckCircle2, Star
} from 'lucide-react';
import Navbar from '../components/common/Navbar.jsx';
import Footer from '../components/common/Footer.jsx';
import { CATEGORIES } from '../utils/constants.js';

const stats = [
  { label: 'Complaints Resolved', value: '12,400+' },
  { label: 'Active Wards Covered', value: '48' },
  { label: 'Avg. Resolution Time', value: '3.2 days' },
  { label: 'Citizen Satisfaction', value: '4.6 / 5' }
];

const features = [
  { icon: MapPin, title: 'Pin-point location', description: 'Use live GPS or drop a pin on the map so field teams find the exact spot, every time.' },
  { icon: Camera, title: 'Photo evidence', description: 'Attach photos of the issue directly from your phone to speed up verification.' },
  { icon: Bell, title: 'Real-time updates', description: 'Get notified the moment your complaint is verified, assigned, or resolved.' },
  { icon: ShieldCheck, title: 'Transparent tracking', description: 'Follow every complaint through a clear, stage-by-stage status timeline.' },
  { icon: Clock, title: 'Faster resolution', description: 'Auto-routing to the right department cuts out manual handoffs and delay.' },
  { icon: TrendingUp, title: 'Ward-level analytics', description: 'City officials use live dashboards to spot patterns and plan proactively.' }
];

const steps = [
  { icon: FileText, title: 'Report the issue', description: 'Pick a category, describe the problem, attach a photo and pin the location.' },
  { icon: UserCheck, title: 'Verified & assigned', description: 'Your complaint is verified and routed to the right department and officer.' },
  { icon: Wrench, title: 'Work gets done', description: 'Track progress live as the assigned team works on resolving the issue.' },
  { icon: CheckCircle2, title: 'Confirm & rate', description: 'Once resolved, confirm the fix and rate your experience.' }
];

const LandingPage = () => {
  return (
    <div className="bg-civic-50">
      <Navbar />

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(20,184,138,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(25,63,82,0.10),transparent_50%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-signal-200 bg-signal-50 px-4 py-1.5 text-xs font-semibold text-signal-700">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-500" /> Now live across 48 wards
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-civic-900 sm:text-5xl">
              Report a civic issue.<br /> Watch it get <span className="text-signal-600">fixed.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-civic-500">
              Potholes, broken streetlights, overflowing garbage — report it in under a minute and follow every
              step until your municipal corporation resolves it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="btn-accent px-6 py-3 text-base">
                Report an Issue <ArrowRight size={17} />
              </Link>
              <Link to="/track" className="btn-secondary px-6 py-3 text-base">
                Track a Complaint
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold text-civic-900">{s.value}</p>
                  <p className="mt-1 text-xs text-civic-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="card overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-civic-100 bg-civic-900 px-5 py-3 text-white">
                <span className="text-sm font-semibold">Complaint SC-2026-000118</span>
                <span className="badge bg-signal-500/20 text-signal-300">In Progress</span>
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-center gap-3 rounded-xl bg-civic-50 p-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                    <Wrench size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-civic-800">Pothole near MG Road junction</p>
                    <p className="text-xs text-civic-400">Roads & Potholes · Ward 3</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Complaint Submitted', done: true },
                    { label: 'Verified & Assigned', done: true },
                    { label: 'Work In Progress', done: true, current: true },
                    { label: 'Resolved', done: false }
                  ].map((step, i) => (
                    <div key={step.label} className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                          step.done ? 'bg-signal-500 text-white' : 'bg-civic-100 text-civic-400'
                        } ${step.current ? 'ring-4 ring-signal-100' : ''}`}
                      >
                        {step.done ? '✓' : i + 1}
                      </span>
                      <span className={`text-sm ${step.done ? 'text-civic-800 font-medium' : 'text-civic-400'}`}>{step.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-cardHover sm:block">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-civic-200" />
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold text-civic-800">2,340 citizens</p>
                  <p className="text-[11px] text-civic-400">reported issues this month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-civic-900">Why use this platform</h2>
          <p className="mt-3 text-civic-500">Built for both citizens and municipal staff — clarity, speed, and accountability at every step.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card group transition hover:shadow-cardHover">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-civic-700 text-white transition group-hover:bg-signal-500">
                <f.icon size={19} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-civic-900">{f.title}</h3>
              <p className="mt-1.5 text-sm text-civic-500">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="services" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-civic-900">What can you report</h2>
            <p className="mt-3 text-civic-500">Twelve categories covering the everyday issues that affect your neighborhood.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="card flex flex-col items-start gap-3 transition hover:-translate-y-0.5 hover:shadow-cardHover">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${cat.color}1a`, color: cat.color }}>
                  <cat.icon size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-civic-900">{cat.name}</p>
                  <p className="mt-0.5 text-xs text-civic-400">{cat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-civic-900">How it works</h2>
          <p className="mt-3 text-civic-500">From report to resolution in four clear stages.</p>
        </div>
        <div className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-civic-200 lg:block" />
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-civic-700 text-white">
                <step.icon size={20} />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-signal-600">Step {i + 1}</p>
              <h3 className="mt-1 text-base font-semibold text-civic-900">{step.title}</h3>
              <p className="mt-1.5 max-w-xs text-sm text-civic-500">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-civic-900 px-8 py-14 text-center sm:px-16">
          <Star className="mx-auto mb-4 text-signal-400" size={26} />
          <h2 className="font-display text-3xl font-bold text-white">Your city gets better when you speak up</h2>
          <p className="mx-auto mt-3 max-w-xl text-civic-300">
            Join thousands of citizens making their neighborhoods safer and cleaner — one complaint at a time.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/register" className="btn-accent px-6 py-3 text-base">Create Free Account</Link>
            <Link to="/admin/login" className="rounded-full border border-civic-600 px-6 py-3 text-base font-semibold text-civic-200 transition hover:bg-civic-800">
              Municipal Staff Login
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
