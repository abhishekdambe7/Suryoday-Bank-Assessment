import { CircleCheck, CircleX } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import StatusBadge, { normalizeStatus } from '../components/common/StatusBadge';
import { subjects } from '../utils/courseData';
import {
  selectEligibilityResult,
  selectSubmittedStudent,
  selectStudentLoading,
  selectStudentError,
} from '../redux/selectors';

function readCourseName(item) {
  if (typeof item === 'string') {
    return item;
  }
  if (item && typeof item === 'object') {
    return item.course || item.courseName || item.name || '';
  }

  return '';
}

function subjectLabels(keys) {
  return keys.map((key) => subjects.find((subject) => subject.key === key)?.label || key).join(', ');
}

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const reduxResult = useSelector(selectEligibilityResult);
  const submittedStudent = useSelector(selectSubmittedStudent);
  const loading = useSelector(selectStudentLoading);
  const apiError = useSelector(selectStudentError);
  const saved = location.state?.response ? location.state : null;
  const response = reduxResult || saved?.response;

  if (loading) {
    return (
      <section className="w-full">
        <div className="rounded-[14px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="m-0 text-slate-600 dark:text-slate-300">Checking eligibility...</p>
        </div>
      </section>
    );
  }

  if (apiError) {
    return (
      <section className="w-full">
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-blue-900 dark:text-indigo-200 min-[801px]:text-[28px]">
            Eligibility Result
          </h1>
        </div>
        <div className="rounded-[14px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="m-0 rounded-xl bg-red-50 px-3.5 py-3 text-[13px] text-red-800 dark:bg-red-950/60 dark:text-red-200">
            {apiError}
          </p>
        </div>
      </section>
    );
  }

  if (!response) {
    return (
      <section className="w-full">
        <div className="mb-5">
          <h1 className="mb-1.5 text-2xl font-bold text-blue-900 dark:text-indigo-200 min-[801px]:text-[28px]">
            Eligibility Result
          </h1>
          <p className="mb-5 text-slate-500 dark:text-slate-400">
            Submit the registration form to see your eligibility result.
          </p>
        </div>
        <div className="rounded-[14px] border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="mb-4 text-slate-600 dark:text-slate-300">No eligibility result is available yet.</p>
          <button
            type="button"
            className="h-[42px] rounded-[10px] bg-blue-900 px-4 font-semibold text-white transition hover:bg-blue-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            onClick={() => navigate('/')}
          >
            Go to Registration
          </button>
        </div>
      </section>
    );
  }

  const studentName = response.studentName || submittedStudent?.studentName;
  const age = response.age || submittedStudent?.age;
  const gender = response.gender || submittedStudent?.gender;
  const course = response.course || response.desiredCourse || submittedStudent?.desiredCourse;
  const eligible = normalizeStatus(response.eligible);
  const reason = response.reason || response.message || 'No reason was provided.';
  const recommendations = Array.isArray(response.recommendedCourses)
    ? response.recommendedCourses.map(readCourseName).filter(Boolean)
    : [];

  let cardClass = '';
  if (eligible === true) {
    cardClass = 'border-t-4 border-green-600';
  } else if (eligible === false) {
    cardClass = 'border-t-4 border-red-600';
  }

  return (
    <section className="w-full">
      <div className="mb-5">
        <h1 className="mb-1.5 text-2xl font-bold text-blue-900 dark:text-indigo-200 min-[801px]:text-[28px]">
          Eligibility Result
        </h1>
        <p className="mb-5 text-slate-500 dark:text-slate-400">Eligibility is based on your submitted details.</p>
      </div>

      <article
        className={`rounded-[14px] border border-slate-200 bg-white p-[22px] shadow-sm dark:border-slate-800 dark:bg-slate-900 ${cardClass}`}
      >
        <div
          className={`mb-4 flex items-center gap-2.5 ${
            eligible === true ? 'text-green-800 dark:text-green-300' : ''
          } ${eligible === false ? 'text-red-800 dark:text-red-300' : ''}`}
        >
          {eligible === true ? <CircleCheck size={28} /> : null}
          {eligible === false ? <CircleX size={28} /> : null}
          <StatusBadge status={response.eligible} />
        </div>
        <dl className="mb-4 grid grid-cols-1 gap-4 min-[701px]:grid-cols-2">
          {[
            ['Student Name', studentName || '—'],
            ['Selected Course', course || '—'],
            ['Age', age || '—'],
            ['Gender', gender || '—'],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="mb-1 text-[13px] text-slate-500 dark:text-slate-400">{label}</dt>
              <dd className="m-0 text-base font-semibold text-slate-900 dark:text-slate-100">
                {value}
              </dd>
            </div>
          ))}
          {typeof response.average === 'number' ? (
            <div>
              <dt className="mb-1 text-[13px] text-slate-500 dark:text-slate-400">Relevant Average</dt>
              <dd className="m-0 text-base font-semibold text-slate-900 dark:text-slate-100">
                {response.average.toFixed(2)}%
              </dd>
            </div>
          ) : null}
        </dl>
        <p className="mb-0 leading-6 text-slate-700 dark:text-slate-300">{reason}</p>
        {Array.isArray(response.requiredSubjects) && response.requiredSubjects.length > 0 ? (
          <p className="mb-0 leading-6 text-slate-700 dark:text-slate-300">
            Required subjects: {subjectLabels(response.requiredSubjects)}
          </p>
        ) : null}
        {recommendations.length > 0 ? (
          <section className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-100">
              Recommended Courses
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3">
              {recommendations.map((courseName, index) => (
                <article
                  key={`${courseName}-${index}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {courseName}
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </article>

      <div className="mt-5 flex flex-wrap gap-2.5 max-[700px]:flex-col">
        <button
          type="button"
          className="h-[42px] rounded-[10px] bg-blue-900 px-4 font-semibold text-white transition hover:bg-blue-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 max-[700px]:w-full"
          onClick={() => navigate('/')}
        >
          Apply Again
        </button>
        <button
          type="button"
          className="h-[42px] rounded-[10px] border border-blue-200 bg-white px-4 font-semibold text-blue-900 transition hover:bg-blue-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-slate-800 max-[700px]:w-full"
          onClick={() => navigate('/history')}
        >
          View Submission History
        </button>
      </div>
    </section>
  );
}

export default ResultPage;
