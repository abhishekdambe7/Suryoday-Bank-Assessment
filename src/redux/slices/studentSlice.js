import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { checkEligibility } from '../../api/eligibilityService';
import { subjects } from '../../utils/courseData';

const emptyMarks = {
  physics: '',
  chemistry: '',
  mathematics: '',
  biology: '',
  accountancy: '',
  businessStudies: '',
  economics: '',
  history: '',
  psychology: '',
  sociology: '',
  politicalScience: '',
  english: '',
  geography: '',
};

function createEmptyForm() {
  return {
    studentName: '',
    age: '',
    gender: '',
    jeeQualified: '',
    neetQualified: '',
    desiredCourse: '',
    marks: { ...emptyMarks },
  };
}

export const submitEligibility = createAsyncThunk(
  'student/submitEligibility',
  async (payload, { rejectWithValue }) => {
    try {
      return await checkEligibility(payload);
    } catch (error) {
      return rejectWithValue(error.message || 'Could not check eligibility.');
    }
  }
);

const initialState = {
  form: createEmptyForm(),
  submittedStudent: null,
  result: null,
  loading: false,
  error: '',
};

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    updateField(state, action) {
      const { name, value } = action.payload;
      if (name !== 'marks' && Object.prototype.hasOwnProperty.call(state.form, name)) {
        state.form[name] = value;
      }
    },
    updateMark(state, action) {
      const { name, value } = action.payload;
      if (!subjects.some((subject) => subject.key === name)) {
        return;
      }
      state.form.marks[name] = value;
    },
    resetForm(state) {
      state.form = createEmptyForm();
      state.submittedStudent = null;
      state.result = null;
      state.error = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitEligibility.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(submitEligibility.fulfilled, (state, action) => {
        state.loading = false;
        state.result = action.payload;
        state.submittedStudent = action.meta.arg;
        state.error = '';
      })
      .addCase(submitEligibility.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message || 'Could not check eligibility.';
      });
  },
});

export const { updateField, updateMark, resetForm } = studentSlice.actions;
export default studentSlice.reducer;
