import { take, put, call, fork } from 'redux-saga/effects';
import {
  USER_UPLOAD_LOGO,
  LOGOUT_USER,
  GET_USER_DATA,
  UPDATE_USER,
} from '../actions/ActionTypes';
import {
  SAGA_ALERT_TIMEOUT,
  SOMETHING_WRONG,
  MESSAGE_TYPES,
  SIGNUP_SUCCESS_MSG,
} from '../constants';
import { getUserDataSuccess, updateUserSuccess } from '../actions/UserActions';

import {
  USER_UPLOAD_LOGO as USER_UPLOAD_LOGO_URL,
  LOGOUT_USER as LOGOUT_USER_URL,
  GET_USER_DATA as GET_USER_DATA_URL,
  UPDATE_USER as UPDATE_USER_URL,
  callRequest,
} from '../config/WebService';
import ApiSauce from '../services/ApiSauce';
import { makeUSerData } from '../helpers/userHelper';

function alert(message, type = 'error') {
  setTimeout(() => {}, SAGA_ALERT_TIMEOUT);
}

function* getUser() {
  while (true) {
    const { responseCallback } = yield take(GET_USER_DATA.REQUEST);

    try {
      const response = yield call(
        callRequest,
        GET_USER_DATA_URL,
        {},
        '',
        {},
        ApiSauce,
      );

      if (response.user) {
        yield put(getUserDataSuccess(makeUSerData(response)));
        if (responseCallback) responseCallback();
      } else {
        if (responseCallback) responseCallback(null, 'err');
        alert(response.message || SOMETHING_WRONG);
      }
    } catch (err) {
      if (responseCallback) responseCallback(null, err);
      alert(err.message);
    }
  }
}
function* updateUser() {
  while (true) {
    const { payload, responseCallback } = yield take(UPDATE_USER.REQUEST);

    try {
      const response = yield call(
        callRequest,
        UPDATE_USER_URL,
        payload,
        '',
        {},
        ApiSauce,
      );

      if (response) {
        yield put(updateUserSuccess(makeUSerData(response)));
      } else {
        if (responseCallback) responseCallback(null, 'err');
        alert(response.message || SOMETHING_WRONG);
      }
    } catch (err) {
      if (responseCallback) responseCallback(null, err);
      alert(err.message);
    }
  }
}

export default function* root() {
  yield fork(getUser);
  yield fork(updateUser);
}
