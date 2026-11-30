import { isKnownCourse, subjects, courseRequiredSubjects } from './courseData';
import { getRequiredExams } from './eligibility';

export function validateStudentForm(form) {
  const errors = {};

  const studentName = typeof form.studentName === 'string' ? form.studentName.trim() : '';
  if (!studentName) {
    errors.studentName = 'Student name is required.';
  } else if (!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(studentName)) {
    errors.studentName = 'Name can contain only letters and single spaces.';
  }

  if (form.age === '' || form.age === null || form.age === undefined) {
    errors.age = 'Age is required.';
  } else {
    const age = typeof form.age === 'number' || typeof form.age === 'string'
      ? Number(form.age)
      : Number.NaN;
    if (!Number.isInteger(age) || age < 17 || age > 25) {
      errors.age = 'Age must be a whole number between 17 and 25.';
    }
  }

  if (!['Male', 'Female', 'Other'].includes(form.gender)) {
    errors.gender = 'Please select a gender.';
  }

  const markErrors = {};
  subjects.forEach((subject) => {
    const value = form.marks?.[subject.key];
    if (value === '' || value === null || value === undefined) {
      return;
    }

    const text = String(value).trim();
    const marks = Number(text);
    if (
      (typeof value !== 'string' && typeof value !== 'number') ||
      !/^\d+(\.\d+)?$/.test(text) ||
      !Number.isFinite(marks) ||
      marks < 0 ||
      marks > 100
    ) {
      markErrors[subject.key] = 'Enter marks between 0 and 100.';
    }
  });

  if (Object.keys(markErrors).length > 0) {
    errors.marks = markErrors;
  }

  if (form.desiredCourse && isKnownCourse(form.desiredCourse)) {
    const requiredKeys = courseRequiredSubjects[form.desiredCourse] || [];
    const missingRequiredMarks = {};
    requiredKeys.forEach((key) => {
      const value = form.marks?.[key];
      if (value === '' || value === null || value === undefined) {
        missingRequiredMarks[key] = 'This mark is required for the selected course.';
      }
    });
    if (Object.keys(missingRequiredMarks).length > 0) {
      errors.marks = { ...(errors.marks || {}), ...missingRequiredMarks };
    }
  }

  const requiredExams = getRequiredExams(form.desiredCourse);
  if (requiredExams.jee && !['yes', 'no'].includes(form.jeeQualified)) {
    errors.jeeQualified = 'Please select whether you qualified JEE.';
  }

  if (requiredExams.neet && !['yes', 'no'].includes(form.neetQualified)) {
    errors.neetQualified = 'Please select whether you qualified NEET.';
  }

  if (!form.desiredCourse) {
    errors.desiredCourse = 'Please select a course.';
  } else if (!isKnownCourse(form.desiredCourse)) {
    errors.desiredCourse = 'Please select a course from the list.';
  }

  return errors;
}

export function buildEligibilityPayload(form) {
  const payload = {
    studentName: form.studentName.trim(),
    age: Number(form.age),
    gender: form.gender,
    jeeQualified: form.jeeQualified === 'yes',
    neetQualified: form.neetQualified === 'yes',
    desiredCourse: form.desiredCourse,
  };

  subjects.forEach((subject) => {
    const value = form.marks[subject.key];
    if (value !== '' && value !== null && value !== undefined) {
      payload[subject.key] = Number(value);
    } else {
      payload[subject.key] = null;
    }
  });
  return payload;
}
