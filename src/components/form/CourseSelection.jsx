import SelectInput from '../common/SelectInput';
import { courseGroups } from '../../utils/courseData';

function CourseSelection({ value, error, onChange }) {
  return (
    <section className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-[14px] text-lg font-semibold text-slate-800 dark:text-slate-100">Desired Course</h2>
      <div className="max-w-md">
        <SelectInput
          label="Course"
          name="desiredCourse"
          value={value}
          onChange={onChange}
          groups={courseGroups}
          error={error}
          required
          placeholder="Select a course"
        />
      </div>
    </section>
  );
}

export default CourseSelection;
