import { courseRequiredSubjects, subjects } from '../../utils/courseData';
import FormInput from '../common/FormInput';

function SubjectMarks({ course, marks, errors, onChange }) {
  const requiredSubjects = courseRequiredSubjects[course] || [];

  return (
    <div className="grid grid-cols-1 gap-4 min-[801px]:grid-cols-2">
      {subjects.map((subject) => (
        <FormInput
          key={subject.key}
          label={subject.label}
          name={subject.key}
          type="number"
          min="0"
          max="100"
          step="any"
          inputMode="decimal"
          value={marks[subject.key]}
          onChange={onChange}
          error={errors[subject.key]}
          required={requiredSubjects.includes(subject.key)}
          placeholder="0 - 100"
        />
      ))}
    </div>
  );
}

export default SubjectMarks;
