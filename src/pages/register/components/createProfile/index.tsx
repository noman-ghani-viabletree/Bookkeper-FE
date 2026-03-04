import React , {useEffect} from 'react';
import { connect } from 'react-redux';
import {
  Grid,
  InputBase,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Tooltip,
  Typography,
  withStyles,
} from '@material-ui/core';
import { useSelector, useDispatch } from 'react-redux';
import { Controller, useForm } from 'react-hook-form';
import { Link,Redirect } from 'react-router-dom';
import { Button } from '../../../../components';
import {updateUserRequest,getUserDataRequest} from "../../../../actions/UserActions"
import {} from "../../../../actions/UserActions"
import styles from './index.module.css';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const countries = require('../../../../country.json');

const BootstrapInput = withStyles((theme: any) => ({
  root: {
    'label + &': {
      marginTop: '10px',
    },
  },
  input: {
    borderRadius: 4,
    position: 'relative',
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '20px 26px 20px 12px',
    width: '100%',
    transition: theme.transitions.create(['border-color', 'box-shadow']),
    '&:focus': {
      borderRadius: 4,
      borderColor: '#003A63',
    },
    '&:hover': {
      borderRadius: 4,
      borderColor: '#003A63',
    },
  },
}))(InputBase);

const CreateProfile: React.FC = (props): JSX.Element => {
  const dispatch = useDispatch();
  const { register, handleSubmit, control } = useForm();
  const { name, city, work, mobile, countryISO,authorised , picture } = props.user;
  useEffect(() => {
    dispatch(getUserDataRequest());
  }, []);

  const onSubmit = (data: any) => {
    dispatch(
      updateUserRequest({
        name: data.name,
        city: data.city,
        work: data.work,
        mobile: data.mobile,
        countryISO: data.countryISO,
        picture
      },()=>{
        alert("done")
      }),
    );
  };
  return (
   
    <form onSubmit={handleSubmit(onSubmit)}>
       {!authorised && <Redirect to="/home" />}
      <Grid className={`bg-background ${styles.container}`}>
        <Grid container direction="column">
          <Grid item style={{ marginBottom: '24px' }}>
            <p className={styles.create}>Create a New Account</p>
          </Grid>
          <Grid item>
            <Tooltip title="Without leading zeroes or country code">
              <TextField
                label="Phone"
                required
                variant="outlined"
                style={{ width: '100%', marginBottom: '10px' }}
                name="mobile"
                inputRef={register({ required: true })}
                defaultValue={mobile}
                autoFocus
              />
            </Tooltip>
            <TextField
              label="Name"
              required
              variant="outlined"
              style={{ width: '100%', marginBottom: '10px' }}
              name="name"
              inputRef={register({ required: true })}
              defaultValue={name}
            />
            <TextField
              label="City"
              required
              variant="outlined"
              style={{ width: '100%', marginBottom: '10px' }}
              name="city"
              inputRef={register({ required: true })}
              defaultValue={city}
            />
            <TextField
              label="Work"
              required
              variant="outlined"
              style={{ width: '100%' }}
              name="work"
              inputRef={register({ required: true })}
              defaultValue={work}
            />
            <InputLabel style={{ marginTop: '10px' }} id="countryISO">
              Country
            </InputLabel>
            <Controller
              name="countryISO"
              control={control}
              defaultValue={countryISO || ''}
              rules={{ required: true }}
              as={
                <Select
                  style={{ width: '100%' }}
                  id="countryISO"
                  input={<BootstrapInput />}
                >
                  {countries.map((item: any) => (
                    <MenuItem key={item.alpha3} value={item.alpha3}>
                      {item.emoji}
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
              }
            />
          </Grid>
        </Grid>
        <Grid item>
          <p className={styles.toaContainer}>
            *By Pressing the Create Account button you agree to our{' '}
            <Link to="/register/toa" style={{ color: '#003a63' }}>
              Terms and Conditions
            </Link>
          </p>
          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            type="submit"
          >
            <Typography variant="button" style={{ fontWeight: 700 }}>
              CREATE ACCOUNT
            </Typography>
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

const mapStateToProps = ({user}) => ({ user : user});
const actions = {updateUserRequest};
export default connect(
  mapStateToProps,
  actions,
)(CreateProfile);
