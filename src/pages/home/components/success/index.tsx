import React from 'react';
import { useHistory } from 'react-router-dom';
import { Grid, Typography } from '@material-ui/core';
import { Button, Icon } from '../../../../components';

import styles from './index.module.css';

const Success: React.FC = (): React.ReactElement => {
  const history = useHistory();

  return (
    <Grid className={styles.parent}>
      <Grid className={styles.container}>
        <Grid className={styles.successIconContianer}>
          <Icon type="success" />
        </Grid>
        <Typography align="center" className={styles.success}>
          SUCCESS
        </Typography>
        <Typography align="center" className={styles.secondaryText}>
          Transaction was Saved Successfully
        </Typography>
      </Grid>
      <Grid className={styles.linkContainer}>
        <Button
          className={styles.linkText}
          variant="contained"
          fullWidth
          size="large"
          color="primary"
          onClick={() => history.replace('/add')}
        >
          ADD NEW TRANSACTION
        </Button>
      </Grid>
    </Grid>
  );
};

export default Success;
