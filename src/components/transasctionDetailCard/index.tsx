import React from 'react';
import { useHistory } from 'react-router-dom';
import { CardActionArea, Grid, Checkbox } from '@material-ui/core';
import dayjs from 'dayjs';
import Icon from '../icon';
import { INCurrecny } from '../../services/Util';

import styles from './index.module.css';

interface Props {
  name: string;
  date: string;
  amount: number;
  type: string;
  id: string;
  data: any;
  toggleOn?: boolean;
  onCheckBoxClick?: () => void;
  checked?: boolean;
}

const TransactionDetailCard: React.FC<Props> = (props): JSX.Element => {
  const {
    name,
    date,
    amount,
    type,
    toggleOn,
    id,
    data,
    onCheckBoxClick,
    checked,
  } = props;
  const history = useHistory();

  const handleClick = () => {
    history.push({
      pathname: `/transaction/${id}`,
      state: { name, date, amount, details: true, type, data },
    });
  };

  return (
    <div className={styles.container}>
      {toggleOn && (
        <Checkbox
          color="primary"
          style={{ marginRight: '7px' }}
          onClick={onCheckBoxClick}
          checked={checked}
        />
      )}
      <CardActionArea style={{ margin: '4px 0px' }} onClick={handleClick}>
        <Grid
          container
          direction="row"
          className={`bg-background ${styles.actionAreaContainer}`}
        >
          <Grid
            item
            xs={2}
            alignItems="center"
            style={{ display: 'flex', marginRight: 14 }}
          >
            <Icon type={type} />
          </Grid>
          <Grid container direction="column" xs={9} justify="space-between">
            <Grid container direction="row" justify="space-between">
              <p className={styles.nameText}>{name}</p>
              <p className={`text-${type} ${styles.amountText}`}>
                {INCurrecny(amount)}
              </p>
            </Grid>
            <p className={styles.dateText}>
              {dayjs(date).format('DD MMM, YYYY, HH:mm A')}
            </p>
          </Grid>
        </Grid>
      </CardActionArea>
    </div>
  );
};

export default TransactionDetailCard;
