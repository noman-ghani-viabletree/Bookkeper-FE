import React, { useEffect } from 'react';
import { Grid, Typography } from '@material-ui/core';
import { useDispatch ,connect} from 'react-redux';
import { getServer } from '../../../../services/Util'
import styles from './index.module.css';
import { Images } from '../../../../theme';
import {getUserDataRequest} from "../../../../actions/UserActions"


const GoogleSignIn: React.FC = (props): React.ReactElement => {

 
  const server = getServer();
  const dispatch = useDispatch();

  useEffect(() => {
   dispatch(getUserDataRequest())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Grid justify="center" className={`bg-background ${styles.container}`}>
      <a href={`${server}/google/login`}>
        <img alt="google-logo" src={Images.GoogleImage} />
        <Typography color="primary">Tap to login with Google</Typography>
      </a>
    </Grid>
  );
};


const mapStateToProps = ({}) => ({});

export default connect(
  mapStateToProps,
)(GoogleSignIn);
