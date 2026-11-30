import {
  handleRequest,
  handleResponse,
  handleResponseError,
} from './interceptors';
import { clearAccessToken, getAccessToken, setAccessToken } from '../auth/tokenService';

afterEach(() => {
  clearAccessToken();
});

test('request interceptor attaches a bearer token when available', () => {
  setAccessToken('test-access-token');
  const config = handleRequest({ headers: {} });

  expect(config.headers.Authorization).toBe('Bearer test-access-token');
});

test('request interceptor allows requests without a token', () => {
  const config = handleRequest({ headers: { Accept: 'application/json' } });

  expect(config.headers.Authorization).toBeUndefined();
  expect(config.headers.Accept).toBe('application/json');
});

test('successful responses return response data', () => {
  const data = { eligible: true };

  expect(handleResponse({ data })).toBe(data);
});

test('401 errors clear the token and expose a useful message without retrying', async () => {
  setAccessToken('expired-token');
  const error = {
    config: {},
    response: { status: 401, data: {} },
    message: 'Request failed',
  };

  await expect(handleResponseError(error)).rejects.toBe(error);

  expect(getAccessToken()).toBeNull();
  expect(error.message).toMatch(/no longer authorized/i);
  expect(error.config._retry).toBeUndefined();
});

test('403 errors use the server message when available', async () => {
  const error = {
    response: { status: 403, data: { message: 'Administrator access is required.' } },
    message: 'Request failed',
  };

  await expect(handleResponseError(error)).rejects.toBe(error);

  expect(error.message).toBe('Administrator access is required.');
});

test.each([
  [{ code: 'ECONNABORTED', message: 'timeout' }, /timed out/i],
  [{ code: 'ERR_NETWORK', message: 'Network Error' }, /unable to reach the server/i],
  [{ response: { status: 503, data: {} }, message: 'Request failed' }, /server encountered an error/i],
])('response errors normalize network and server failures', async (error, message) => {
  await expect(handleResponseError(error)).rejects.toBe(error);
  expect(error.message).toMatch(message);
});
