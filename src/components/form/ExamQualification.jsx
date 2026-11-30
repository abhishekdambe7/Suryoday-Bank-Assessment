import RadioGroup from '../common/RadioGroup';
import { qualificationOptions } from '../../utils/constants';

function ExamQualification({ form, errors, onChange, requiredExams }) {
  return (
    <section className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-[14px] text-lg font-semibold text-slate-800 dark:text-slate-100">Qualification Exams</h2>
      <div className="grid grid-cols-1 gap-4 min-[801px]:grid-cols-2">
        <RadioGroup
          label="JEE Qualified"
          name="jeeQualified"
          value={form.jeeQualified}
          options={qualificationOptions}
          onChange={onChange}
          error={errors.jeeQualified}
          required={requiredExams.jee}
        />
        <RadioGroup
          label="NEET Qualified"
          name="neetQualified"
          value={form.neetQualified}
          options={qualificationOptions}
          onChange={onChange}
          error={errors.neetQualified}
          required={requiredExams.neet}
        />
      </div>
    </section>
  );
}

export default ExamQualification;
