import { clearAccessToken, getAccessToken } from '../auth/tokenService';

export function handleRequest(config) {
  const token = getAccessToken();
  if (token) {
    config.headers = config.headers || {};
    if (typeof config.headers.set === 'function') {
      config.headers.set('Authorization', `Bearer ${token}`);
    } else {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}

export function handleResponse(response) {
  return response.data;
}

export function handleResponseError(error) {
  const status = error.response && error.response.status;
  const data = error.response && error.response.data;
  const serverMessage = data && (data.message || data.error);
  let message;

  if (status === 401) {
    clearAccessToken();
    message = typeof serverMessage === 'string'
      ? serverMessage
      : 'Your session is no longer authorized. Please try again.';
  } else if (status === 403) {
    message = typeof serverMessage === 'string'
      ? serverMessage
      : 'You do not have permission to perform this action.';
  } else if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    message = 'The request timed out. Please try again.';
  } else if (!error.response) {
    message = 'Unable to reach the server. Check your connection and try again.';
  } else if (typeof serverMessage === 'string') {
    message = serverMessage;
  } else if (status >= 500) {
    message = 'The server encountered an error. Please try again.';
  } else {
    message = `The request failed with status ${status}.`;
  }

  error.message = message;
  return Promise.reject(error);
}
