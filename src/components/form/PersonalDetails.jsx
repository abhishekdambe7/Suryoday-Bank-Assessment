import FormInput from '../common/FormInput';
import RadioGroup from '../common/RadioGroup';
import { genderOptions } from '../../utils/constants';

function PersonalDetails({ form, errors, onChange }) {
  return (
    <section className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-[14px] text-lg font-semibold text-slate-800 dark:text-slate-100">Personal Information</h2>
      <div className="grid grid-cols-1 gap-4 min-[801px]:grid-cols-2">
        <FormInput
          label="Student Name"
          name="studentName"
          value={form.studentName}
          onChange={onChange}
          error={errors.studentName}
          required
          placeholder="Enter your full name"
        />
        <FormInput
          label="Age"
          name="age"
          type="number"
          min="17"
          max="25"
          step="1"
          inputMode="numeric"
          value={form.age}
          onChange={onChange}
          error={errors.age}
          required
          placeholder="17 - 25"
        />
      </div>
      <RadioGroup
        label="Gender"
        name="gender"
        value={form.gender}
        options={genderOptions}
        onChange={onChange}
        error={errors.gender}
        required
      />
    </section>
  );
}

export default PersonalDetails;
