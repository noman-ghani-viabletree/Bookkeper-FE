/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { useSelector, useDispatch ,connect} from 'react-redux';
import { useForm } from 'react-hook-form';
import { Grid, MenuItem, TextField } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import {sendOTP,setCountryCode} from "../../../../actions/UserActions"
import styles from './index.module.css';
import { Images } from '../../../../theme';
import {Button} from"../../../../components"

interface CountryProps {
  code: string;
  country: string;
  iso: string;
  img?: string;
  length: number;
}

const countries: Array<CountryProps> = [
  {
    code: '+91',
    country: 'India',
    iso: 'IN',
    img: Images.IN,
    length: 10,
  },
  {
    code: '+880',
    country: 'Bangladesh',
    iso: 'BGD',
    img: Images.BDG,
    length: 10,
  },
  {
    code: '+1',
    country: 'USA',
    iso: 'USA',
    img: Images.USA,
    length: 10,
  },
  {
    code: '+44',
    country: 'UK',
    iso: 'GBR',
    img: Images.UK,
    length: 10,
  },
];

const SendOtp: React.FC = (): JSX.Element => {
  const dispatch = useDispatch();
  const history = useHistory();
  const { register, handleSubmit, errors } = useForm();

  const country = useSelector((state: any) => state.global.countryCode);
  const selectedCountry = countries.filter((item) => item.code === country);

  const handleCodeChange = (code: string) => {
    dispatch(setCountryCode(code));
  };

  const onSubmit = async (data: any) => {
    await dispatch(sendOTP(data.mobile));
    history.push('/register/verify');
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.formContainer}>
      <Grid className={`bg-background ${styles.container}`}>
        <Grid container direction="row" spacing={1} justify="center">
          <Grid item xs={4}>
            <TextField
              value={country}
              onChange={(e) => handleCodeChange(e.target.value)}
              select
              required
              variant="outlined"
              fullWidth
            >
              {countries.map((item) => (
                <MenuItem key={item.iso} value={item.code}>
                  <div className={styles.menuItemContainer}>
                    {item.img && <img src={item.img} alt={item.iso} />}
                    {item.iso}
                  </div>
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={8}>
            <TextField
              required
              variant="outlined"
              label="Mobile Number"
              fullWidth
              inputRef={register({
                required: true,
                maxLength: selectedCountry[0].length,
                minLength: selectedCountry[0].length,
              })}
              name="mobile"
              defaultValue={useSelector((state: any) => state.global.mobile)}
              type="number"
            />
            {errors.mobile && (
              <p className={styles.error}>Phone Number not valid</p>
            )}
          </Grid>
        </Grid>
        <Button variant="contained" color="primary" size="large" type="submit">
          <p>GET OTP</p>
        </Button>
      </Grid>
    </form>
  );
};


const mapStateToProps = ({}) => ({});
const actions = {sendOTP,setCountryCode};
export default connect(
  mapStateToProps,
  actions,
)(SendOtp);
