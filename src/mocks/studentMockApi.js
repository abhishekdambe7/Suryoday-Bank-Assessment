import { evaluateEligibility } from '../utils/eligibility';

const HISTORY_KEY = 'courseEligibilitySubmissionHistory';

function readSubmissionHistory() {
  try {
    const storedHistory = window.localStorage.getItem(HISTORY_KEY);
    const history = storedHistory ? JSON.parse(storedHistory) : [];
    return Array.isArray(history) ? history : [];
  } catch {
    throw new Error('Could not read persisted submission history.');
  }
}

export async function checkEligibilityMock(student) {
  if (!student || typeof student !== 'object') {
    throw new Error('A valid student payload is required.');
  }

  const result = evaluateEligibility(student);
  const history = readSubmissionHistory();
  const nextId = history.reduce(
    (maximum, item) => Math.max(maximum, Number(item.id) || 0),
    0
  ) + 1;
  const submission = { ...student, ...result, id: nextId };
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify([submission, ...history]));
  } catch {
    throw new Error('Could not save submission history.');
  }

  return {
    studentName: student.studentName,
    age: student.age,
    gender: student.gender,
    ...result,
    id: nextId,
  };
}

export async function getSubmissionHistoryMock() {
  return readSubmissionHistory();
}
