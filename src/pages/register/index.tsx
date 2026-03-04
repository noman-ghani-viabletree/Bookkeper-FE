import React, { lazy , useState} from 'react';
import { Redirect, Route, Switch, useRouteMatch,useParams } from 'react-router-dom';
import { useSelector,connect ,useDispatch} from 'react-redux';
import { Container, Grid, Typography } from '@material-ui/core';
import {setToken,getUserDataRequest} from "../../actions/UserActions"
import styles from './index.module.css';
import _ from 'lodash';

const CreateProfile = lazy(() => import('./components/createProfile'));
const SendOtp = lazy(() => import('./components/sendOtp'));
const TOA = lazy(() => import('./components/toa'));
const VerifyOtp = lazy(() => import('./components/verifyOtp'));
const GoogleSignIn = lazy(() => import('./components/google'));

const Register: React.FC = (props): JSX.Element => {
  const dispatch = useDispatch();
  const [loading , setLoading] = useState(true);
  const { path } = useRouteMatch();
  const search = window.location.search;
  const params = new URLSearchParams(search);
  const tkn = params.get("tkn") || null;
  const { mobile, otpVerified, name, city, authorised, toa } = props.user;
  if(!_.isEmpty(tkn)){
        dispatch(setToken(tkn))
        dispatch(getUserDataRequest(()=>{
          setTimeout(() => {
            setLoading(false)
          }, 1000);
        }))
  }else{
    dispatch(getUserDataRequest(()=>{
      setTimeout(() => {
        setLoading(false)
      }, 500);
      
    }))
  }


  if (loading) {
    return <div className="loading">Loading...</div>;
}

  return (
    <Container
      maxWidth="sm"
      className={`bg-gradient ${styles.contianer}`}
      style={{ display: 'flex', padding: 0 }}
    >
      

      {/* ENABLE - OTP */}
      {/* {authorised && !mobile && <Redirect to="/register/sendotp" />}
      {authorised && mobile && !otpVerified && (
        <Redirect to="/register/verify" />
      )}
      {otpVerified && authorised && (!name || !city) && (
        <Redirect to="/register/create" />
      )}
      {authorised && otpVerified && name && city && !toa && (
        <Redirect to="/register/toa" />
      )}
      {authorised && otpVerified && name && city && toa && (
        <Redirect to="/home" />
      )} */}

      {authorised && (!name || !city) && <Redirect to="/register/create" />}
      {authorised && name && city && !toa && <Redirect to="/register/toa" />}
      {authorised && name && city && toa && <Redirect to="/home" />}

      <Switch>
        <Route exact path={path} component={GoogleSignIn} />
        <Route path={`${path}/sendotp`}>
          <Grid container direction="column">
            <Grid item style={{ color: 'white', padding: '20px 24px' }}>
              <Typography
                variant="h5"
                style={{
                  marginBottom: '20px',
                  fontSize: '20px',
                  fontWeight: 500,
                }}
              >
                Aspen Capital
              </Typography>
              <p className={styles.text}>Verify Your Mobile Number</p>
            </Grid>
          </Grid>
          <SendOtp />
        </Route>
        <Route path={`${path}/verify`} component={VerifyOtp} />
        <Route path={`${path}/create`} component={CreateProfile} />
        <Route path={`${path}/toa`} component={TOA} />
      </Switch>
    </Container>
  );
};

const mapStateToProps = ({user}) => ({user : user})
const actions = {};
export default connect(
  mapStateToProps,
  actions,
)(Register);
