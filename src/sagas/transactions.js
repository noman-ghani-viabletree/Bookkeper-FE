import { take, put, call, fork } from 'redux-saga/effects';
import { GET_TRANSACTIONS } from '../actions/ActionTypes';
import { SAGA_ALERT_TIMEOUT, SOMETHING_WRONG } from '../constants';
import { getTransactionsSuccess } from '../actions/TransactionsActions';

import {
  GET_TRANSACTIONS as GET_TRANSACTIONS_URL,
  callRequest,
} from '../config/WebService';
import ApiSauce from '../services/ApiSauce';
import { makeUSerData } from '../helpers/userHelper';

function alert(message, type = 'error') {
  setTimeout(() => {}, SAGA_ALERT_TIMEOUT);
}

function* getTransactions() {
  while (true) {
    const { payload, responseCallback } = yield take(GET_TRANSACTIONS.REQUEST);

    try {
      const response = yield call(
        callRequest,
        GET_TRANSACTIONS_URL,
        {},
        payload,
        {},
        ApiSauce,
      );
      if (response) {
        yield put(getTransactionsSuccess(response));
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
  yield fork(getTransactions);
}
