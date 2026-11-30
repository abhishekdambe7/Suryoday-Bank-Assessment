import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { buildEligibilityPayload, validateStudentForm } from '../utils/validators';
import { updateField, updateMark, submitEligibility, resetForm } from '../redux/slices/studentSlice';
import { addHistoryRecord } from '../redux/slices/historySlice';
import {
  selectStudentForm,
  selectStudentLoading,
  selectStudentError,
} from '../redux/selectors';

function useStudentForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const form = useSelector(selectStudentForm);
  const submitting = useSelector(selectStudentLoading);
  const submitError = useSelector(selectStudentError);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(resetForm());
  }, [dispatch]);

  function handleChange(event) {
    const { name, value } = event.target;
    if (name === 'desiredCourse') {
      dispatch(updateField({ name, value }));
      setErrors({});
      return;
    }

    if (name === 'studentName') {
      if (!/^[A-Za-z ]*$/.test(value)) {
        setErrors((current) => ({
          ...current,
          studentName: 'Name can contain only letters and single spaces.',
        }));
        return;
      }
      dispatch(updateField({ name, value: value.replace(/ {2,}/g, ' ') }));
      setErrors((current) => ({ ...current, studentName: '' }));
      return;
    }

    if (name === 'age') {
      if (value === '') {
        dispatch(updateField({ name, value }));
        setErrors((current) => ({ ...current, age: '' }));
        return;
      }
      if (!/^\d{1,2}$/.test(value)) {
        return;
      }
      const age = Number(value);
      if (value.length === 1) {
        if (!['1', '2'].includes(value)) {
          return;
        }
        dispatch(updateField({ name, value }));
        setErrors((current) => ({ ...current, age: '' }));
        return;
      }
      if (age < 17 || age > 25) {
        setErrors((current) => ({
          ...current,
          age: 'Age must be a whole number between 17 and 25.',
        }));
        return;
      }
      dispatch(updateField({ name, value }));
      setErrors((current) => ({ ...current, age: '' }));
      return;
    }

    dispatch(updateField({ name, value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function handleMarksChange(event) {
    const { name, value } = event.target;
    if (value !== '') {
      const marks = Number(value);
      if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
        setErrors((current) => ({
          ...current,
          marks: {
            ...(current.marks || {}),
            [name]: 'Enter marks between 0 and 100.',
          },
        }));
        return;
      }
    }
    dispatch(updateMark({ name, value }));
    setErrors((current) => ({
      ...current,
      marks: { ...(current.marks || {}), [name]: '' },
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateStudentForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const payload = buildEligibilityPayload(form);
    const action = await dispatch(submitEligibility(payload));
    if (submitEligibility.fulfilled.match(action)) {
      const data = action.payload;
      dispatch(addHistoryRecord({
        id: Date.now(),
        studentName: payload.studentName,
        course: payload.desiredCourse,
        eligible: data.eligible,
        timestamp: data.timestamp,
      }));
      navigate('/result', { state: { response: data } });
    }
  }

  return {
    form,
    errors,
    submitting,
    submitError,
    handleChange,
    handleMarksChange,
    handleSubmit,
  };
}

export default useStudentForm;
