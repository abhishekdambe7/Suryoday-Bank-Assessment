import {
  courseGroups,
  courseRequiredSubjects,
  engineeringCutoffs,
  medicineCutoffs,
} from './courseData';

export const allCourses = courseGroups.flatMap((group) => group.courses);

export function getCourseCategory(course) {
  const group = courseGroups.find((item) => item.courses.includes(course));
  return group ? group.label : null;
}

export function getRequiredExams(course) {
  const category = getCourseCategory(course);
  return {
    jee: category === 'Engineering',
    neet: category === 'Medicine',
  };
}

export function evaluateCourse(student, course) {
  const category = getCourseCategory(course);
  const subjectKeys = courseRequiredSubjects[course] || [];

  if (!category) {
    return { eligible: false, reason: 'The selected course is not in the predefined course list.', average: null };
  }

  const missingSubjects = [];
  const invalidSubjects = [];
  let totalMarks = 0;

  subjectKeys.forEach((key) => {
    const value = student[key];
    if (
      value === '' ||
      value === null ||
      value === undefined ||
      (typeof value === 'string' && value.trim() === '')
    ) {
      missingSubjects.push(key);
      return;
    }

    if (typeof value !== 'string' && typeof value !== 'number') {
      invalidSubjects.push(key);
      return;
    }

    const text = String(value);
    const mark = Number(text);
    if (!/^\d+(\.\d+)?$/.test(text) || !Number.isFinite(mark) || mark < 0 || mark > 100) {
      invalidSubjects.push(key);
      return;
    }

    totalMarks += mark;
  });

  if (missingSubjects.length > 0) {
    return {
      eligible: false,
      reason: `Missing required subject marks: ${missingSubjects.join(', ')}.`,
      average: null,
    };
  }

  if (invalidSubjects.length > 0) {
    return {
      eligible: false,
      reason: `Invalid marks for: ${invalidSubjects.join(', ')}. Marks must be between 0 and 100.`,
      average: null,
    };
  }

  const average = totalMarks / subjectKeys.length;
  let examName = '';
  let examQualified = true;
  let cutoff;

  if (category === 'Engineering') {
    examName = 'JEE';
    examQualified = student.jeeQualified;
    cutoff = engineeringCutoffs[course];
  } else if (category === 'Medicine') {
    examName = 'NEET';
    examQualified = student.neetQualified;
    cutoff = medicineCutoffs[course];
  }

  if (!examQualified) {
    return {
      eligible: false,
      reason: `${examName} qualification is required for ${category.toLowerCase()} courses.`,
      average,
    };
  }

  if (cutoff !== undefined && average < cutoff) {
    return {
      eligible: false,
      reason: `Required subject average is ${average.toFixed(2)}%, but ${cutoff}% is required.`,
      average,
    };
  }

  if (examName) {
    return {
      eligible: true,
      reason: `Meets all eligibility criteria: ${examName} qualified and required subject average is ${average.toFixed(2)}%.`,
      average,
    };
  }

  return {
    eligible: true,
    reason: `Meets all subject requirements. Required subject average is ${average.toFixed(2)}%; no extra cutoff is specified.`,
    average,
  };
}

export function evaluateEligibility(student) {
  const selected = evaluateCourse(student, student.desiredCourse);
  const recommendedCourses = [];

  if (!selected.eligible) {
    for (const course of allCourses) {
      if (course === student.desiredCourse) {
        continue;
      }

      if (evaluateCourse(student, course).eligible) {
        recommendedCourses.push(course);
      }

      if (recommendedCourses.length === 3) {
        break;
      }
    }
  }

  return {
    eligible: selected.eligible,
    course: student.desiredCourse,
    reason: selected.reason,
    recommendedCourses,
    timestamp: new Date().toISOString(),
    average: selected.average,
    requiredSubjects: courseRequiredSubjects[student.desiredCourse] || [],
  };
}
