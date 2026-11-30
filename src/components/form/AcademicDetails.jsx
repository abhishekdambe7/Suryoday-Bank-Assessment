import SubjectMarks from './SubjectMarks';

function AcademicDetails({ course, marks, errors, onChange }) {
  return (
    <section className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-[14px] text-lg font-semibold text-slate-800 dark:text-slate-100">Academic Details</h2>
      <p className="-mt-1 mb-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
        Enter marks for the subjects you have taken. Marks must be between 0 and 100; only subjects required by your selected course are mandatory. Enter marks for other subjects and select the related exam results to receive recommendations from other course groups.
      </p>
      <SubjectMarks course={course} marks={marks} errors={errors} onChange={onChange} />
    </section>
  );
}

export default AcademicDetails;
