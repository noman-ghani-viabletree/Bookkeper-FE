import React from 'react';
import {
  Card,
  Container,
  Grid,
  IconButton,
  Paper,
  TableBody,
  TableCell,
  Table,
  TableRow,
  TableContainer,
  TableHead,
} from '@material-ui/core';
import { KeyboardBackspace } from '@material-ui/icons';
import { Redirect, useHistory, useLocation } from 'react-router-dom';
import dayjs from 'dayjs';
import toNumber from 'lodash/toNumber';
import { INCurrecny } from '../../services/Util';

import styles from './index.module.css';

interface LocationState {
  name: string;
  amount: number;
  date: string;
  details?: string;
  type: string;
  data: any;
}

const Transaction: React.FC = (): React.ReactElement => {
  const { state } = useLocation<LocationState>();
  const history = useHistory();
  return !state ? (
    <Redirect to="/home" />
  ) : (
    <Container
      maxWidth="sm"
      style={{ padding: 0 }}
      className={styles.container}
    >
      <Grid className={`bg-gradient ${styles.header}`}>
        <Grid className={styles.topBar}>
          <IconButton onClick={() => history.goBack()}>
            <KeyboardBackspace htmlColor="white" />
          </IconButton>
          <p className={styles.topText}>{state.name}</p>
        </Grid>
        <Grid className={styles.gistContainer}>
          <Card variant="elevation" className={styles.gistCard}>
            <p className={`${styles.gistAmount} text-${state.type}`}>
              {/* {INCurrecny(state.amount)} */}
            </p>
            <p className={`${styles.gistAmount} text-${state.type}`}>
              {dayjs(state.date).format('DD MMM, YYYY, HH:mm A')}
            </p>
          </Card>
        </Grid>
        <Grid xs={12} className={styles.detailContainer}>
          <p className={styles.detailText}>Details</p>
          {state.details && (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Debit</TableCell>
                    <TableCell>Credit</TableCell>
                    <TableCell>Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {state.data.map((row: any) => (
                    <TableRow key={row}>
                      <TableCell component="th" scope="row">
                        {row.debitLabel}
                      </TableCell>
                      <TableCell>{row.creditLabel}</TableCell>
                      <TableCell>
                        {INCurrecny(
                          toNumber(row.transactionAmount.split(',').join('')),
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default Transaction;
