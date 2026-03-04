import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch ,connect} from 'react-redux';
import { useForm } from 'react-hook-form';
import { Grid, Typography } from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { Button, OtpInput } from '../../../../components';
import {sendOTP,verifyOTP} from "../../../../actions/UserActions" 

import styles from './index.module.css';

const VerifyOtp: React.FC = (): JSX.Element => {
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();
  const [alert, setAlert] = useState(false);
  const { countryCode, mobile } = useSelector((state: any) => state.global);

  const onSubmit = async (data: any) => {
    const res = await dispatch(verifyOTP(data.otp));

    if (!res) {
      setAlert(() => {
        setTimeout(() => {
          setAlert(false);
        }, 2000);
        return true;
      });
    }
  };

  const [leftSeconds, setLeftSeconds] = useState(30);
  const startTimer = () => {
    setInterval(() => setLeftSeconds((prev) => prev - 1), 1000);
  };

  const handleClick = () => {
    dispatch(sendOTP(mobile));
    setLeftSeconds(30);
  };

  useEffect(() => {
    startTimer();
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid className={`bg-background ${styles.container}`}>
        <Grid className={styles.item}>
          <Grid item alignItems="center" direction="column">
            <p className={styles.heading}>
              OTP Sent to {countryCode} - {mobile}
            </p>
            <Link to="/register/sendotp" className={styles.link}>
              <Typography color="primary" className={styles.editText}>
                Edit Number
              </Typography>
            </Link>
          </Grid>
          <Grid item style={{ marginTop: '20px' }}>
            <OtpInput ref={register({ required: true })} />
          </Grid>
          <Grid item style={{ marginTop: '70px' }}>
            {leftSeconds >= 0 ? (
              <p className={styles.resendText}>
                Resend OTP in {leftSeconds} Seconds
              </p>
            ) : (
              <Typography
                color="primary"
                className={styles.resend}
                onClick={handleClick}
              >
                Resend OTP
              </Typography>
            )}
          </Grid>
          {alert && (
            <Alert
              variant="filled"
              severity="error"
              style={{ marginTop: '10px' }}
            >
              Verification failed.
            </Alert>
          )}
        </Grid>
        <Button variant="contained" color="primary" size="large" type="submit">
          <Typography variant="button" style={{ fontWeight: 700 }}>
            SUBMIT
          </Typography>
        </Button>
      </Grid>
    </form>
  );
};

const mapStateToProps = ({}) => ({});
const actions = {sendOTP,verifyOTP};
export default connect(
  mapStateToProps,
  actions,
)(VerifyOtp);

