/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Grid from '@material-ui/core/Grid';
import { ArrowForward } from '@material-ui/icons';
import isNaN from 'lodash/isNaN';
import {getTransactionsRequest} from "../../../../actions/TransactionsActions"
import { Button, TransactionDetailCard } from '../../../../components';
import { INCurrecny } from '../../../../services/Util';

import styles from './index.module.css';

const Base: React.FC = (): JSX.Element => {
  const transactions: any = useSelector(
    (state: any) => state.transactions.transactions,
  );
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [recentTransactionsAmount, setRecentTransactionsAmount] = useState(0);

  useEffect(() => {
    const newState =
      transactions &&
      transactions.slice(
        0,
        transactions.length > 10 ? 10 : transactions.length,
      );
    if (newState !== null) {
      setRecentTransactions(newState);
      let totalAmount = 0;
      newState.forEach((item: any) => {
        if (!isNaN(item[0].amount)) totalAmount += item[0].amount;
      });
      setRecentTransactionsAmount(totalAmount);
      getTransactionsRequest();
    }

  }, [transactions]);
  return (
    <div className={styles.container}>
      <Grid className={`bg-gradient ${styles.topBanner}`}>
        <Grid item>
          <p className={styles.topHeading}>TRANSACTIONS</p>
        </Grid>
        <Grid item>
          <p className={styles.topAmount}>
            {INCurrecny(recentTransactionsAmount)}
          </p>
        </Grid>
      </Grid>
      <Grid className={styles.recentContainer}>
        <Grid item>
          <p className={styles.recentText}>Recent Transactions</p>
        </Grid>
        <Grid className={styles.scrollContainer}>
          {recentTransactions.length !== 0 &&
            recentTransactions.map((item: any) => (
              <TransactionDetailCard
                {...item[0]}
                data={item.slice(1, item.length)}
              />
            ))}
          {recentTransactions.length === 0 && 'No transactions yet'}
        </Grid>
      </Grid>
      <Link to="/add" className={styles.addLink}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<ArrowForward />}
          size="large"
          className={styles.addBtn}
        >
          ADD TRANSACTION
        </Button>
      </Link>
    </div>
  );
};

export default Base;
