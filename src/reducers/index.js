import { combineReducers } from 'redux';
import user from './user';
import node from './node';
import general from './general';
import settings from './settings';
import transactions from './transactions';

export default combineReducers({
  user,
  node,
  general,
  Intl,
  settings,
  transactions,
});
