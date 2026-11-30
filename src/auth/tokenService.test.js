import { clearAccessToken, getAccessToken, setAccessToken } from './tokenService';

afterEach(() => {
  clearAccessToken();
});

test('token provider stores and returns an access token in memory', () => {
  setAccessToken(' access-token ');

  expect(getAccessToken()).toBe('access-token');
});

test('token provider clears the access token', () => {
  setAccessToken('access-token');
  clearAccessToken();

  expect(getAccessToken()).toBeNull();
});

test('token provider ignores empty or invalid token values', () => {
  setAccessToken('access-token');
  setAccessToken(' ');
  expect(getAccessToken()).toBeNull();

  setAccessToken('access-token');
  setAccessToken(null);
  expect(getAccessToken()).toBeNull();
});
