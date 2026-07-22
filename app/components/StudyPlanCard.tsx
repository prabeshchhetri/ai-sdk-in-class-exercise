export type StudyPlanOutput = {
  subjects: string[];
  days: number;
  hoursPerDay: number;
  minutesPerSession: number;
  sessionsPerDay: number;
  totalSessions: number;
  totalPlannedHours: number;
  unusedMinutesPerDay: number;
  schedule: Array<{
    day: number;
    sessions: Array<{
      session: number;
      subject: string;
      minutes: number;
    }>;
  }>;
};

type StudyPlanCardProps = {
  plan: StudyPlanOutput;
};

export default function StudyPlanCard({
  plan,
}: StudyPlanCardProps) {
  return (
    <section className="mt-3 overflow-hidden rounded-2xl border border-indigo-400/30 bg-slate-950/70">
      <header className="border-b border-slate-700 bg-indigo-500/10 px-4 py-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
              AI SDK tool result
            </p>

            <h3 className="mt-1 text-lg font-bold text-white">
              Personalized Study Plan
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              A balanced schedule generated from your available
              study time.
            </p>
          </div>

          <span className="w-fit rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            Plan ready
          </span>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 border-b border-slate-700 p-4 sm:grid-cols-4">
        <SummaryItem
          label="Days"
          value={String(plan.days)}
        />

        <SummaryItem
          label="Hours per day"
          value={String(plan.hoursPerDay)}
        />

        <SummaryItem
          label="Total sessions"
          value={String(plan.totalSessions)}
        />

        <SummaryItem
          label="Planned hours"
          value={String(plan.totalPlannedHours)}
        />
      </div>

      <div className="p-4">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Subjects
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {plan.subjects.map(subject => (
              <span
                key={subject}
                className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {plan.schedule.map(day => (
            <article
              key={day.day}
              className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900"
            >
              <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
                <h4 className="font-semibold text-white">
                  Day {day.day}
                </h4>

                <span className="text-xs text-slate-400">
                  {day.sessions.length}{' '}
                  {day.sessions.length === 1
                    ? 'session'
                    : 'sessions'}
                </span>
              </div>

              <div className="divide-y divide-slate-800">
                {day.sessions.map(session => (
                  <div
                    key={`${day.day}-${session.session}`}
                    className="flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-xs font-bold text-indigo-300">
                        {session.session}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-200">
                          {session.subject}
                        </p>

                        <p className="text-xs text-slate-500">
                          Focused study session
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
                      {session.minutes} min
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs leading-5 text-amber-200">
          Take a short break between sessions. You have approximately{' '}
          <strong>{plan.unusedMinutesPerDay} unused minutes</strong>{' '}
          available each day.
        </div>
      </div>
    </section>
  );
}

type SummaryItemProps = {
  label: string;
  value: string;
};

function SummaryItem({
  label,
  value,
}: SummaryItemProps) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-3">
      <p className="text-xs text-slate-500">{label}</p>

      <p className="mt-1 text-lg font-bold text-white">
        {value}
      </p>
    </div>
  );
}