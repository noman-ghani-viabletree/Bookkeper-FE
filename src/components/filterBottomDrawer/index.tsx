/* eslint-disable jsx-a11y/no-static-element-interactions */
import React, { useEffect } from 'react';
import { Drawer, Grid, IconButton } from '@material-ui/core';
import { Close as CloseIcon } from '@material-ui/icons';
import dayjs from 'dayjs';
import camelCase from 'lodash/camelCase';

import CustomButtom from '../button';

import styles from './index.module.css';

interface Props {
  open: boolean;
  onClose: () => void;
  values: Array<string | number>;
}

interface CustomChipProps {
  label: string;
  id: string;
  onClick: () => void;
  checked: boolean;
}
// TODO: Convert to date range using dayjs
const today = new Date(dayjs(Date.now()).format('DD-MMM-YYYY')).valueOf();
const millisec7days = 7 * 24 * 60 * 60 * 1000;
const millisec1month = 28 * 24 * 60 * 60 * 1000;
const millsec3month = 3 * 28 * 24 * 60 * 60 * 1000;
const millsec1year = 12 * 28 * 24 * 60 * 60 * 1000;
const typeFilters = ['Buy', 'Sell', 'Invest', 'Finance', 'Tax', 'Show More'];
const dateFilters = [
  {
    id: 'today',
    title: 'Today',
    timestamp: today,
  },
  {
    id: 'last7days',
    title: 'Last 7 days',
    timestamp: today - millisec7days,
  },
  {
    id: 'last1Month',
    title: 'Last 1 Month',
    timestamp: today - millisec1month,
  },
  {
    id: 'last3Months',
    title: 'Last 3 Months',
    timestamp: today - millsec3month,
  },
  {
    id: 'lastYear',
    title: 'Last 1 Year',
    timestamp: today - millsec1year,
  },
];

const CustomChip: React.FC<CustomChipProps> = ({
  label,
  id,
  onClick,
  checked,
}): JSX.Element => {
  useEffect(() => {
    if (checked)
      document.querySelector(`#${id}`)?.classList.add('chip-clicked');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleClick = () => {
    const chipEle = document.querySelector(`#${id}`);
    if (chipEle?.classList.contains('chip-clicked')) {
      chipEle.classList.remove('chip-clicked');
    } else chipEle?.classList.add('chip-clicked');

    onClick();
  };
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div
      className="chip"
      id={id}
      onClick={handleClick}
      style={{ margin: '3px 8px 3px 0px' }}
    >
      {label}
    </div>
  );
};

const FilterBottomDrawer: React.FC<Props> = ({
  open,
  onClose,
  values,
}): React.ReactElement => {
  const handleClick = (item: string | number) => {
    if (typeof item === 'number')
      values.forEach((i, index) => {
        if (typeof i === 'number' && i !== item) {
          const ele = dateFilters.find((e) => e.timestamp === i);
          document
            .querySelector(`#${ele?.id}`)
            ?.classList.remove('chip-clicked');
          values.splice(index, 1);
        }
      });

    let value = item;
    if (typeof item === 'string') value = item.toLowerCase();
    if (values.includes(value)) values.splice(values.indexOf(value), 1);
    else values.push(value);
  };

  return (
    <Drawer open={open} onClose={onClose} anchor="bottom">
      <Grid direction="column" container>
        <Grid className={styles.container}>
          <IconButton
            onClick={onClose}
            style={{ position: 'absolute', left: 0 }}
          >
            <CloseIcon />
          </IconButton>
          <p className={styles.filterText}>Filters</p>
        </Grid>
        <Grid className={styles.typeContainer}>
          <p className={styles.typeHeading}>Filter By Type</p>
          <Grid container direction="row" className={styles.chipContainer}>
            {typeFilters.map((item) => {
              return (
                <CustomChip
                  label={item}
                  id={camelCase(item)}
                  onClick={() => handleClick(item)}
                  checked={values.includes(item.toLowerCase())}
                />
              );
            })}
          </Grid>
        </Grid>
        <Grid container direction="column" className={styles.dateContainer}>
          <p className={styles.typeHeading}>Filter By Date</p>
          <Grid container direction="row" className={styles.chipContainer}>
            {dateFilters.map((item) => (
              <CustomChip
                label={item.title}
                id={item.id}
                onClick={() => handleClick(item.timestamp)}
                checked={values.includes(item.timestamp)}
              />
            ))}
          </Grid>
        </Grid>
        <Grid className={styles.btn}>
          <CustomButtom onClick={onClose} fullWidth>
            APPLY FILTERS
          </CustomButtom>
        </Grid>
      </Grid>
    </Drawer>
  );
};

export default FilterBottomDrawer;
