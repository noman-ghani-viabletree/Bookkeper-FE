/* eslint-disable import/no-anonymous-default-export */
// @flow
import Immutable from 'seamless-immutable';
import _ from 'lodash';
import {
  LOGOUT_USER,
  GET_USER_DATA,
  SET_TOKEN,
  UPDATE_USER,
} from '../actions/ActionTypes';

const initialState = Immutable({
  mobile: null,
  otpVerified: false,
  email: '',
  name: null,
  city: null,
  toa: false,
  authorised: false,
  transactions: [],
  currency: null,
  token: '',
  googleToken: '',
  exp: 0,
  iat: 0,
  work: null,
  countryISO: null,
  picture: null,
  locale: null,
  country: null,
  countryCode: null,
  userName: null,
});

export default (state = initialState, action) => {
  switch (action.type) {
    case LOGOUT_USER.SUCCESS: {
      return Immutable.merge({ ...state, ...initialState });
    }
    case GET_USER_DATA.SUCCESS: {
      return Immutable.merge(state, action.data);
    }
    case UPDATE_USER.SUCCESS: {
      return Immutable.merge(state, action.data);
    }

    case SET_TOKEN: {
      return Immutable.merge(state, {
        token: action.token,
      });
    }
    default:
      return state;
  }
};

// export type UserDocument = mongoose.Document & {
//   email: string;
//   password: string;
//   passwordResetToken: string;
//   passwordResetExpires: Date;
//   number: number;
//   latestOTP: string;
//   countryCode: string;
//   locale: string;
//   currency: string;
//   country: string;
//   countryISO: string;
//   google: string;
//   tokens: AuthToken[];

//   profile: {
//     name: string;
//     gender: string;
//     location: string;
//     work: string;
//     website: string;
//     picture: string;
//     toa: boolean;
//   };

//   comparePassword: comparePasswordFunction;
//   gravatar: (size: number) => string;
// };
