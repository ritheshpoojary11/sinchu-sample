import AsyncStorage from '@react-native-async-storage/async-storage';
import { call, putResolve } from 'redux-saga/effects';
import { Constants } from '../constants';
import { isValidElement } from '../utils/helper';
import { ERROR_CODE } from '../utils/SessionManagerConstants';
import API from './ApiConfig';
import { NETWORK_METHOD, REST_API_TYPE } from './SessionConst';
import { SESSION_ACTION } from './sessionmanager/SessionActionConst';
import SessionSkipError from './SessionSkipError';

export const apiCall = (apiCallFunc, ...args) => {
  return call(function* () {
    let networkConfig = null;
    try {
      networkConfig = yield call(apiCallFunc, ...args);
      let result;

      if (networkConfig.restAPIType === REST_API_TYPE.BASIC || networkConfig.restAPIType === REST_API_TYPE.AUTH) {
        const accessToken = yield AsyncStorage.getItem('access_token'); // consistent key
        if (accessToken && accessToken.length > 0) {
          if (!networkConfig.config) {
            networkConfig.config = { headers: {} };
          } else if (!networkConfig.config.headers) {
            networkConfig.config.headers = {};
          }
          networkConfig.config.headers.Authorization = `Bearer ${accessToken}`;
        }
      }

      try {
        if (
          networkConfig.restAPIType === REST_API_TYPE.AUTH ||
          networkConfig.restAPIType === REST_API_TYPE.BASIC
        ) {
          result = yield handleAPICall(networkConfig);
        }
      } catch (e) {
        yield* clearSessionAndLogout({});
      }

      return result;
    } catch (result) {
      console.log('Error caught:', result);
      if (isValidElement(networkConfig) && networkConfig.restAPIType !== REST_API_TYPE.NONE) {
        const value = isSessionFailed(result);
        if (value) {
          yield* clearSessionAndLogout({ result });
          throw new SessionSkipError(Constants.SESSION_SKIPPED);
        } else {
          return result;
        }
      }
    }
  });
};

function* handleAPICall(networkConfig) {
  const result = yield call(callNetwork, networkConfig);
  if (isSessionFailed(result)) {
    yield* clearSessionAndLogout({ networkConfig, result });
    return null;
  } else if (!isValidElement(result)) {
    return null;
  }
  return result;
}

function* callNetwork(networkConfig) {
  try {
    console.log('networkConfig in callNetwork:', networkConfig);
    if (isValidElement(networkConfig) && isValidElement(networkConfig.method)) {
      switch (networkConfig.method) {
        case NETWORK_METHOD.GET:
          return yield API.get(networkConfig.url, networkConfig.config || {});
        case NETWORK_METHOD.POST:
          return yield API.post(networkConfig.url, networkConfig.data || {}, networkConfig.config || {});
        case NETWORK_METHOD.PUT:
          return yield API.put(networkConfig.url, networkConfig.data || {}, networkConfig.config || {});
        case NETWORK_METHOD.DELETE:
          if (isValidElement(networkConfig.data)) {
            networkConfig.config = networkConfig.config || {};
            networkConfig.config.data = networkConfig.data;
          }
          return yield API.delete(networkConfig.url, networkConfig.config || {});
        case NETWORK_METHOD.HEAD:
          return yield API.head(networkConfig.url, networkConfig.config || {});
      }
    }
  } catch (e) {
    console.error('Error in callNetwork:', e);
  }
}


function isSessionFailed(result) {
  return (
    isValidElement(result) &&
    isValidElement(result.status) &&
    result.status === ERROR_CODE.UNAUTHORIZED_ACCESS &&
    isValidElement(result.data) &&
    isValidElement(result.data.message) &&
    result.data.message === 'Unauthorized'
  );
}

function* clearSessionAndLogout() {
  yield putResolve({
    type: SESSION_ACTION.INVALID_SESSION,
  });
  // Also handle redirect/navigation here if needed
}
