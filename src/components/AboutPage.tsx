import { COMPANY_STATS, TEAM_MEMBERS, TIMELINE } from '../data/siteContent';
import type { PageId } from '../types/store';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="w-full paper-surface border-b border-plum/15 py-14 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-16">
        {/* Origin Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs text-mocha uppercase tracking-wider">
              Page 05 · About Us — A Company With No Vision
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-plum leading-tight">
              We believe shopping should take 3 minutes. We decided to make it
              take 30.
            </h1>
            <p className="text-base sm:text-lg text-plum/80 leading-relaxed max-w-2xl">
              THE INCONVENIENCE STORE™ began as a deeply unnecessary thought
              during a college website competition: what if a lifestyle store
              looked like it belonged in a design magazine, yet treated every
              click like a gentle negotiation?
            </p>
            <p className="text-sm sm:text-base text-mocha leading-relaxed max-w-2xl">
              We are an imaginary brand with very real commitment issues. We sell
              zero actual inventory, collect ₹0 in revenue, and take immense
              pride in making you read a checkbox twice.
            </p>
          </div>

          <div className="lg:col-span-5 bg-cream-light border-2 border-plum rounded-xl p-6 space-y-4 sticker-shadow">
            <p className="font-mono text-xs uppercase text-mocha">
              Company Values (Allegedly)
            </p>
            <div className="space-y-3 divide-y divide-plum/15">
              <div className="pt-1">
                <h2 className="font-display text-lg font-bold text-plum">
                  01. Polite Frustration
                </h2>
                <p className="text-sm text-plum/75">
                  We never yell. We just ask if you are emotionally prepared.
                </p>
              </div>
              <div className="pt-3">
                <h2 className="font-display text-lg font-bold text-plum">
                  02. Aesthetic Restraint
                </h2>
                <p className="text-sm text-plum/75">
                  Clean typography, balanced cream surfaces, deeply chaotic UX.
                </p>
              </div>
              <div className="pt-3">
                <h2 className="font-display text-lg font-bold text-plum">
                  03. Radical Unhelpfulness
                </h2>
                <p className="text-sm text-plum/75">
                  If a button works too easily, we apologize and give it a mood.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fake Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-plum text-cream rounded-xl border-2 border-plum p-6 space-y-1.5 sticker-shadow"
            >
              <p className="font-display text-4xl font-bold text-mustard tabular-nums">
                {stat.value}
              </p>
              <p className="font-display text-base font-semibold text-cream">
                {stat.label}
              </p>
              <p className="text-xs text-cream/70">{stat.note}</p>
            </div>
          ))}
        </div>

        {/* Management Team & Confused CEO */}
        <div className="space-y-6">
          <div className="space-y-1">
            <p className="font-mono text-xs text-mocha uppercase tracking-wider">
              Imaginary Management Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-plum">
              Meet the people avoiding your emails
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <article
                key={member.name}
                className="bg-cream-light border-2 border-plum rounded-xl p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-14 h-14 rounded-lg border-2 border-plum flex items-center justify-center font-display text-xl font-bold text-plum"
                      style={{ backgroundColor: member.accent }}
                    >
                      {member.initials}
                    </div>
                    {idx === 0 && (
                      <span className="font-mono text-[10px] font-semibold bg-mustard border border-plum px-2 py-0.5 rounded-sm text-plum">
                        Confused CEO
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-plum">
                      {member.name}
                    </h3>
                    <p className="font-mono text-xs text-mocha mt-0.5">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-plum/80 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Absurd Timeline */}
        <div className="space-y-6">
          <div className="space-y-1">
            <p className="font-mono text-xs text-mocha uppercase tracking-wider">
              Absurd Milestones
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-plum">
              A brief history of bad UX ideas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((step) => (
              <div
                key={step.year}
                className="bg-cream-light border-2 border-plum rounded-xl p-6 space-y-2.5"
              >
                <span className="font-mono text-sm font-bold text-coral-deep tabular-nums">
                  {step.year}
                </span>
                <h3 className="font-display text-lg font-bold text-plum">
                  {step.title}
                </h3>
                <p className="text-sm text-plum/75 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-teal/25 border-2 border-plum rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-plum">
              Still curious about our questionable experiments?
            </h2>
            <p className="text-sm text-plum/80">
              Visit The Chaos Room to test your luck or generate an imaginary product.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('chaos')}
            className="bg-plum hover:bg-mocha text-cream px-5 py-3 rounded-md font-display text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            Enter The Chaos Room
          </button>
        </div>
      </div>
    </div>
  );
}
