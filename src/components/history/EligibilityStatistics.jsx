import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { normalizeStatus } from '../common/StatusBadge';

function getCourse(record) {
  return record.desiredCourse || record.courseApplied || record.course || 'Unknown course';
}

function EligibilityStatistics({ records, theme = 'light' }) {
  const eligibleCount = records.filter((record) =>
    normalizeStatus(record.eligible ?? record.eligibilityStatus ?? record.status) === true
  ).length;
  const ineligibleCount = records.filter((record) =>
    normalizeStatus(record.eligible ?? record.eligibilityStatus ?? record.status) === false
  ).length;
  const knownStatusCount = eligibleCount + ineligibleCount;
  const eligibilityRate = knownStatusCount
    ? `${Math.round((eligibleCount / knownStatusCount) * 100)}%`
    : '—';
  const statusData = [
    { name: 'Eligible', value: eligibleCount, color: '#22c55e' },
    { name: 'Not Eligible', value: ineligibleCount, color: '#fb7185' },
  ];
  const courseCounts = records.reduce((counts, record) => {
    const course = getCourse(record);
    counts.set(course, (counts.get(course) || 0) + 1);
    return counts;
  }, new Map());
  const courseData = Array.from(courseCounts, ([course, count]) => ({ course, count }))
    .sort((first, second) => second.count - first.count || first.course.localeCompare(second.course))
    .slice(0, 6);
  const chartTextColor = theme === 'dark' ? '#cbd5e1' : '#64748b';
  const chartGridColor = theme === 'dark' ? '#334155' : '#e2e8f0';
  const tooltipStyle = {
    backgroundColor: theme === 'dark' ? '#111827' : '#ffffff',
    borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
    color: theme === 'dark' ? '#f1f5f9' : '#0f172a',
  };
  const summaryItems = [
    { label: 'Total submissions', value: records.length },
    { label: 'Eligible', value: eligibleCount },
    { label: 'Not eligible', value: ineligibleCount },
    { label: 'Eligibility rate', value: eligibilityRate },
  ];

  return (
    <section className="mb-6" aria-labelledby="statistics-heading">
      <div className="mb-3.5">
        <h2 id="statistics-heading" className="mb-1 text-[19px] font-semibold text-slate-800 dark:text-slate-100">Eligibility statistics</h2>
        <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">Summary of filtered submissions.</p>
      </div>

      <div className="mb-3.5 grid grid-cols-1 gap-3 min-[500px]:grid-cols-2 min-[900px]:grid-cols-4">
        {summaryItems.map(({ label, value }) => (
          <article
            key={label}
            className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            aria-label={`${label}: ${value}`}
          >
            <span className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">
              {label}
            </span>
            <strong className="text-2xl text-slate-800 dark:text-slate-100">{value}</strong>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3.5 min-[900px]:grid-cols-2">
        <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-[15px] font-semibold text-slate-800 dark:text-slate-100">Eligibility breakdown</h3>
          {knownStatusCount ? (
            <div className="h-[260px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={58}
                    outerRadius={88}
                    paddingAngle={4}
                  >
                    {statusData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    labelStyle={{ color: chartTextColor }}
                    itemStyle={{ color: chartTextColor }}
                  />
                  <Legend
                    formatter={(value) => <span className="text-slate-700 dark:text-slate-300">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="grid min-h-[220px] place-items-center text-center text-sm text-slate-500 dark:text-slate-400">Eligibility results are not available.</p>
          )}
        </article>

        <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-[15px] font-semibold text-slate-800 dark:text-slate-100">Course applications</h3>
          <p className="-mt-2 mb-1 text-[13px] text-slate-500 dark:text-slate-400">Top 6 applied courses</p>
          <div className="h-[310px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={courseData}
                layout="vertical"
                margin={{ top: 4, right: 16, bottom: 4, left: 8 }}
              >
                <CartesianGrid stroke={chartGridColor} strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: chartTextColor, fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="course"
                  width={156}
                  tick={{ fill: chartTextColor, fontSize: 11 }}
                  tickFormatter={(value) => (value.length > 22 ? `${value.slice(0, 20)}…` : value)}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  labelStyle={{ color: chartTextColor }}
                  itemStyle={{ color: chartTextColor }}
                />
                <Bar
                  dataKey="count"
                  name="Submissions"
                  fill={theme === 'dark' ? '#a5b4fc' : '#4f46e5'}
                  radius={[0, 5, 5, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>
    </section>
  );
}

export default EligibilityStatistics;
