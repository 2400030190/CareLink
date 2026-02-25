import {
  FaTrophy,
  FaMedal,
  FaHeartbeat,
  FaLaptopCode,
  FaAward,
  FaCheckCircle,
} from 'react-icons/fa';
import { FiClock, FiLayers, FiUsers } from 'react-icons/fi';

const ACHIEVEMENTS = [
  {
    id: 'a1',
    icon: FaLaptopCode,
    title: 'CareLink Project Initiated',
    description: 'Project scope finalized with role-based healthcare workflows and SaaS-grade UI goals.',
    label: 'Milestone · Jan 2026',
    status: 'Completed',
  },
  {
    id: 'a2',
    icon: FaMedal,
    title: 'Frontend Prototype Completed',
    description: 'Core pages, layouts, and navigation implemented with a clinical medical theme.',
    label: 'Deliverable · Feb 2026',
    status: 'Completed',
  },
  {
    id: 'a3',
    icon: FaHeartbeat,
    title: 'Virtual Consultation Module Designed',
    description: 'Mock consultation UI designed for realistic patient-doctor interaction flows.',
    label: 'Module · Feb 2026',
    status: 'Completed',
  },
  {
    id: 'a4',
    icon: FaCheckCircle,
    title: 'Role-Based Authentication Implemented',
    description: 'Frontend-only authentication using localStorage, protected routes, and role redirects.',
    label: 'Feature · Feb 2026',
    status: 'Completed',
  },
  {
    id: 'a5',
    icon: FiLayers,
    title: 'Responsive UI Developed',
    description: 'Mobile-first UI with consistent spacing, cards, and dashboard layouts across roles.',
    label: 'UX · Feb 2026',
    status: 'Completed',
  },
  {
    id: 'a6',
    icon: FaAward,
    title: 'Healthcare UX Design Completed',
    description: 'Polished visual language inspired by modern hospital SaaS platforms and dashboards.',
    label: 'Design · Feb 2026',
    status: 'Completed',
  },
  {
    id: 'a7',
    icon: FaTrophy,
    title: 'Academic Review Submission',
    description: 'Prepared the project for academic evaluation with clean UI, mock data, and clear flows.',
    label: 'Submission · Upcoming',
    status: 'Ongoing',
  },
  {
    id: 'a8',
    icon: FiClock,
    title: 'Cloud Deployment Ready',
    description: 'Production build verified and SPA routing prepared for hosting platforms.',
    label: 'Release · Ready',
    status: 'Completed',
  },
];

const TIMELINE = [
  {
    step: 'Idea',
    title: 'Concept & Scope',
    description: 'Define roles, modules, and core healthcare journeys.',
  },
  {
    step: 'Design',
    title: 'Medical-grade UI',
    description: 'Clinical theme, typography hierarchy, and dashboard system.',
  },
  {
    step: 'Development',
    title: 'Frontend Implementation',
    description: 'Pages, routing, auth context, mock APIs and data.',
  },
  {
    step: 'Testing',
    title: 'UI QA & Responsiveness',
    description: 'Mobile/tablet/desktop checks and polish for review readiness.',
  },
  {
    step: 'Deployment',
    title: 'Release Preparation',
    description: 'Build verified, routing rewrites configured, deploy-ready setup.',
  },
];

function StatusPill({ status }) {
  const isCompleted = status?.toLowerCase() === 'completed';
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border transition-all',
        isCompleted
          ? 'bg-green-50 text-green-700 border-green-200'
          : 'bg-amber-50 text-amber-700 border-amber-200',
      ].join(' ')}
    >
      {status}
    </span>
  );
}

function CounterCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-white rounded-xl border-2 border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 hover:border-[#14B8A6] p-5">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] flex items-center justify-center text-[#16A34A] shadow-sm">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#64748B]">{label}</p>
          <p className="text-2xl font-bold text-[#064E3B]">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F0FDF4] to-[#DCFCE7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <div className="max-w-3xl">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/80 border border-[#BBF7D0] shadow-sm">
              <FaTrophy className="w-7 h-7 text-[#16A34A]" />
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-[#064E3B]">
              Our Achievements
            </h1>
            <p className="mt-4 text-lg text-[#64748B] leading-relaxed">
              Celebrating milestones, recognitions, and progress as we innovate in digital healthcare
              with a clinical, trustworthy, and modern product experience.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {/* Counters */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <CounterCard icon={FiLayers} label="Modules Completed" value="8" />
          <CounterCard icon={FaCheckCircle} label="Features Built" value="25+" />
          <CounterCard icon={FiUsers} label="Team Members" value="4" />
          <CounterCard icon={FiClock} label="Development Hours" value="120+" />
        </section>

        {/* Achievement cards */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-bold text-[#064E3B]">Milestones & Recognitions</h2>
              <p className="mt-1 text-[#64748B]">
                A snapshot of what the team has delivered and what’s in progress.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-xl border-2 border-[#E2E8F0] shadow-md hover:shadow-xl transition-all duration-500 p-6 transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] flex items-center justify-center text-[#16A34A] shadow-sm">
                    <a.icon className="w-6 h-6" />
                  </div>
                  <StatusPill status={a.status} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#064E3B] leading-snug">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  {a.description}
                </p>

                <div className="mt-5">
                  <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0]">
                    {a.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-white rounded-xl border-2 border-[#E2E8F0] shadow-md p-6 sm:p-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#064E3B]">Project Journey</h2>
              <p className="mt-1 text-[#64748B]">
                A clear timeline from concept to deployment readiness.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#16A34A] bg-[#F0FDF4] border border-[#BBF7D0] px-3 py-1.5 rounded-full">
              <FaAward className="w-4 h-4" />
              Medical-grade UI & UX
            </div>
          </div>

          <div className="mt-8 relative">
            <div className="absolute left-4 sm:left-5 top-0 bottom-0 w-px bg-[#E2E8F0]" aria-hidden />
            <div className="space-y-8">
              {TIMELINE.map((t, idx) => (
                <div key={t.step} className="relative pl-12 sm:pl-14">
                  <div className="absolute left-2.5 sm:left-3 top-1">
                    <div className="w-4 h-4 rounded-full bg-[#16A34A] ring-4 ring-[#F0FDF4]" />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold tracking-wide uppercase text-[#16A34A] bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-1 rounded-full">
                      {t.step}
                    </span>
                    <h3 className="text-lg font-bold text-[#064E3B]">{t.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                    {t.description}
                  </p>
                  {idx !== TIMELINE.length - 1 && (
                    <div className="mt-4 h-px bg-[#F1F5F9]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

