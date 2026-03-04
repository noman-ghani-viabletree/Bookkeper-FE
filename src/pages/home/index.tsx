import React, { useEffect, useState, lazy } from 'react';
import {
  BottomNavigation,
  BottomNavigationAction,
  Container,
} from '@material-ui/core';
import {
  Route,
  Switch,
  useRouteMatch,
  useHistory,
  useLocation,
  Redirect,
} from 'react-router-dom';
import { useDispatch, useSelector ,connect} from 'react-redux';
import { getTransactionRequest } from '../../actions/UserActions';
import styles from './index.module.css';
import { Images } from '../../theme';

const Base = lazy(() => import('./components/base'));
const Profile = lazy(() => import('./components/profile'));
const Success = lazy(() => import('./components/success'));
const Transactions = lazy(() => import('./components/transactions'));

const Home: React.FC = (props): JSX.Element => {
  const history = useHistory();
  const { path } = useRouteMatch();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { authorised, otpVerified } = props.user;

  const [value, setValue] = useState(0);

  useEffect(() => {
    if (pathname === '/home/transactions') setValue(1);
    else if (pathname === '/home/profile') setValue(2);
    else if (pathname === '/home/success') setValue(4);
    dispatch(getTransactionRequest());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBottomNavigation: (
    // eslint-disable-next-line @typescript-eslint/ban-types
    event: React.ChangeEvent<{}>,
    value: any,
  ) => void = (event, newValue) => {
    setValue(newValue);
    if (newValue === 0) {
      history.replace('/home');
    } else if (newValue === 1) {
      history.replace('/home/transactions');
    } else if (newValue === 2) {
      history.replace('/home/profile');
    }
  };
  return (
    <>
      {/* ENABLE - OTP */}
      {/* {(!authorised || !otpVerified) && <Redirect to="/register" />} */}
      {!authorised && <Redirect to="/register" />}
      <Container
        className={styles.container}
        maxWidth="sm"
        style={{ padding: 0 }}
      >
        <Switch>
          <Route exact path={path} component={Base} />
          <Route path={`${path}/transactions`} component={Transactions} />
          <Route path={`${path}/profile`} component={Profile} />
          <Route path={`${path}/success`} component={Success} />
        </Switch>
        <BottomNavigation
          value={value}
          onChange={handleBottomNavigation}
          showLabels
          className={styles.bottomNavigation}
        >
          <BottomNavigationAction
            label="Home"
            icon={
              <img
                src={value === 0 ? Images.HomeImage : Images.HomeOutlinedImage}
                alt="home-icon"
              />
            }
            className={styles.bottomNavigationText}
          />
          <BottomNavigationAction
            label="Transactions"
            icon={
              <img
                src={value === 1 ? Images.TransactionImage : Images.TransactionOutlinedImage}
                alt="Transaction-icon"
              />
            }
            className={styles.bottomNavigationText}
          />
          <BottomNavigationAction
            label="Profile"
            icon={
              <img
                src={value === 2 ? Images.PersonImage : Images.PersonOutlinedImage}
                alt="Person-icon"
              />
            }
            className={styles.bottomNavigationText}
          />
        </BottomNavigation>
      </Container>
    </>
  );
};

const mapStateToProps = ({user}) => ({user : user});
const actions = {getTransactionRequest};
export default connect(
  mapStateToProps,
  actions,
)(Home);
