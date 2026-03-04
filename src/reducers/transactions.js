/* eslint-disable import/no-anonymous-default-export */
// @flow
import Immutable from 'seamless-immutable';
import _ from 'lodash';
import { GET_TRANSACTIONS } from '../actions/ActionTypes';

const initialState = Immutable({
  transactions: [],
  // chainName: 'India',
});

export default (state = initialState, action) => {
  switch (action.type) {
    case GET_TRANSACTIONS.SUCCESS: {
      return Immutable.merge(state, {
        transactions: action.transactions,
      });
    }

    default:
      return state;
  }
};
