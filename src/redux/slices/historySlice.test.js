import reducer, { addHistoryRecord, fetchHistory } from './historySlice';

test('new history records are added to the beginning of the list', () => {
  const firstRecord = { id: 1, studentName: 'Alex' };
  const secondRecord = { id: 2, studentName: 'Sam' };
  let state = reducer(undefined, addHistoryRecord(firstRecord));

  state = reducer(state, addHistoryRecord(secondRecord));

  expect(state.records).toEqual([secondRecord, firstRecord]);
});

test('history loading tracks request success and failure', () => {
  let state = reducer(undefined, fetchHistory.pending('request-id'));
  expect(state.loading).toBe(true);

  state = reducer(state, fetchHistory.fulfilled([{ id: 1 }], 'request-id'));
  expect(state.loading).toBe(false);
  expect(state.records).toEqual([{ id: 1 }]);

  state = reducer(
    state,
    fetchHistory.rejected(new Error('History is unavailable.'), 'request-id')
  );
  expect(state.loading).toBe(false);
  expect(state.error).toBe('History is unavailable.');
});
