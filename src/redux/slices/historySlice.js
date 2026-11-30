import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getSubmissionHistory } from '../../api/studentService';

export const fetchHistory = createAsyncThunk(
  'history/fetchHistory',
  () => getSubmissionHistory()
);

const initialState = {
  records: [],
  loading: false,
  error: '',
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addHistoryRecord(state, action) {
      state.records.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistory.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.records = Array.isArray(action.payload) ? action.payload : [];
        state.error = '';
      })
      .addCase(fetchHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Could not load submission history.';
      });
  },
});

export const { addHistoryRecord } = historySlice.actions;
export default historySlice.reducer;
