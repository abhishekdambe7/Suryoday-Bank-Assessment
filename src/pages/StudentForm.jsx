import PersonalDetails from '../components/form/PersonalDetails';
import AcademicDetails from '../components/form/AcademicDetails';
import ExamQualification from '../components/form/ExamQualification';
import CourseSelection from '../components/form/CourseSelection';
import ErrorMessage from '../components/common/ErrorMessage';
import useStudentForm from '../hooks/useStudentForm';
import { getRequiredExams } from '../utils/eligibility';

function StudentForm() {
  const {
    form,
    errors,
    submitting,
    submitError,
    handleChange,
    handleMarksChange,
    handleSubmit,
  } = useStudentForm();
  const requiredExams = getRequiredExams(form.desiredCourse);

  return (
    <section className="w-full">
      <div className="mb-5">
        <h1 className="mb-1.5 text-2xl font-bold text-blue-900 dark:text-indigo-200 min-[801px]:text-[28px]">Student Registration</h1>
        <p className="mb-5 text-slate-500 dark:text-slate-400">Enter your details and check which course you are eligible for.</p>
      </div>

      <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit} noValidate>
        <CourseSelection
          value={form.desiredCourse}
          error={errors.desiredCourse}
          onChange={handleChange}
        />
        <PersonalDetails form={form} errors={errors} onChange={handleChange} />
        <AcademicDetails
          course={form.desiredCourse}
          marks={form.marks}
          errors={errors.marks || {}}
          onChange={handleMarksChange}
        />
        <ExamQualification
          form={form}
          errors={errors}
          onChange={handleChange}
          requiredExams={requiredExams}
        />
        <ErrorMessage>{submitError}</ErrorMessage>
        <button
          type="submit"
          className="h-[42px] min-w-[180px] self-start rounded-[10px] bg-blue-900 px-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-indigo-600 dark:hover:bg-indigo-500 max-[800px]:w-full"
          disabled={submitting}
        >
          {submitting ? 'Checking...' : 'Check Eligibility'}
        </button>
      </form>
    </section>
  );
}

export default StudentForm;
