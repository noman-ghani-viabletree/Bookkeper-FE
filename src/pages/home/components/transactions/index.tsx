/* eslint-disable jsx-a11y/no-static-element-interactions */
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Fuse from 'fuse.js';
import {
  Button,
  Collapse,
  Dialog,
  DialogTitle,
  Grid,
  InputBase,
  Typography,
} from '@material-ui/core';
import {
  GetApp as GetAppIcon,
  Search as SearchIcon,
  SwapVert as SwapVertIcon,
} from '@material-ui/icons';
import { Alert } from '@material-ui/lab';
import dayjs from 'dayjs';
import toNumber from 'lodash/toNumber';

import {
  TransactionDetailCard,
  Chip,
  Button as CustomButton,
  FilterBottomDrawer,
} from '../../../../components';

import styles from './index.module.css';
import { exportCSV, exportPDF } from '../../../../services/downloadUtils';

const filteredValues: Array<string | number> = [];

const filterValues = (data: any, filterItems: Array<string | number>) => {
  const timestamp = filterItems.find((e) => typeof e === 'number');
  return data.filter((item: any) => {
    const typeIncluded = filterItems.includes(item[0].type);
    const dateIncluded =
      timestamp && dayjs(item[0].date).isAfter(dayjs(timestamp));
    let res = false;
    if (dateIncluded !== undefined && filterItems.length === 1)
      res = typeof dateIncluded === 'boolean' && dateIncluded;
    else if (dateIncluded !== undefined)
      res = typeof dateIncluded === 'boolean' && dateIncluded && typeIncluded;
    else if (filterItems.length === 0 || typeIncluded) res = true;
    return res;
  });
};

const Transactions: React.FC = (): React.ReactElement => {
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>(
    [],
  );
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);
  const [alert, setAlert] = useState(false);
  const [downloadData, setDownloadData] = useState<any[]>([]);
  const [selecting, setSelecting] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [filtering, setFiltering] = useState(false);

  const transactions = useSelector((state: any) => state.transactions.transactions);

  const filteredTransactions =
    transactions && filterValues(transactions, filteredValues);
  const list =
    filteredTransactions &&
    filteredTransactions.map((item: any) => {
      return { ...item[0], data: item.slice(1, item.length) };
    });

  const options = {
    keys: ['name', 'date', 'type'],
    isCaseSensitive: true,
  };

  const toggleFiltering = () => {
    setFiltering((f) => !f);
  };

  const fuse = new Fuse(list || [], options);

  const search = (query: string) => {
    const results = fuse.search(query);
    if (query !== '') {
      return results;
    }

    return list.map((doc: any, idx: any) => ({
      item: doc,
      score: 1,
      refIndex: idx,
    }));
  };
  const result = search(searchInput);

  const setTransactions = (clear = false) => {
    const x: string[] = [];
    setDownloadData([]);
    if (result && !clear) {
      result.forEach((item: any) => {
        x.push(item.item.id);
        setDownloadData((prev) => prev.concat([item.item.data]));
      });
    }
    setSelectedTransactions(x);
    if (clear) setDownloadData([]);
  };

  const toggleSelecting = () => {
    setSelectedTransactions([]);
    setSelecting((s) => !s);
  };

  const handleSelection = () => {
    if (result.length === selectedTransactions.length) setTransactions(true);
    else setTransactions();
  };

  const handleCardCheckBoxClick = (id: string, data: any) => {
    if (selectedTransactions.includes(id)) {
      const i = selectedTransactions.indexOf(id);
      setDownloadData((prev) => prev.filter((_, index) => index !== i));
      setSelectedTransactions((prev) => prev.filter((item) => item !== id));
    } else {
      setDownloadData((prev) => prev.concat([data]));
      setSelectedTransactions((prev) => prev.concat(id));
    }
  };

  const handleSearchChange: (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => void = (e) => {
    setSearchInput(e.target.value === '' ? '' : e.target.value);
  };

  const handleDownload = (type: 'pdf' | 'csv') => {
    const columns = ['Debit', 'Credit', 'Amount', 'Date'];
    const rowData: any[] = [];

    downloadData.forEach((item) => {
      item.forEach((data: any) => {
        rowData.push([
          data.debitLabel,
          data.creditLabel,
          toNumber(data.transactionAmount.split(',').join('')),
          data.transactionDate,
        ]);
      });
      rowData.push(['', '', '', '']);
    });

    if (downloadData.length === 0) {
      setAlert(true);
      setTimeout(() => setAlert(false), 2500);
    } else if (type === 'pdf') exportPDF(columns, rowData);
    else exportCSV(columns, rowData);
  };

  const toggleDownloadDialog = () => {
    setDownloadDialogOpen((prev) => !prev);
  };

  return (
    <div className={styles.container}>
      <Grid className={styles.titleContainer}>
        <Typography variant="body1" className={styles.title}>
          Transaction History
        </Typography>
      </Grid>
      <Grid className={styles.search}>
        <div className={styles.searchContainer}>
          <SearchIcon htmlColor="#A8A9AD" className={styles.searchIcon} />
          <InputBase placeholder="Search" onChange={handleSearchChange} />
        </div>
      </Grid>
      <Grid className={styles.filter}>
        <Grid className={styles.filterContainer}>
          <Chip
            label="Filters"
            onClick={toggleFiltering}
            icon={<SwapVertIcon color="inherit" htmlColor="inherit" />}
          />
          <Chip
            label="Select"
            onClick={toggleSelecting}
            icon={<GetAppIcon color="inherit" htmlColor="inherit" />}
          />
        </Grid>
        {selecting && (
          <Grid item>
            <Button
              color="primary"
              className={styles.cancelBtn}
              onClick={toggleSelecting}
            >
              CANCEL
            </Button>
          </Grid>
        )}
      </Grid>
      <Grid className={styles.scrollParent}>
        <Grid className={styles.scroll}>
          {result &&
            result.map((item: any) => (
              <TransactionDetailCard
                onCheckBoxClick={() =>
                  handleCardCheckBoxClick(item.item.id, item.item.data)
                }
                toggleOn={selecting}
                {...item.item}
                checked={selectedTransactions.includes(item.item.id)}
              />
            ))}
          {result && result.length === 0 && 'No transactions yet'}
        </Grid>
      </Grid>
      {selecting && (
        <div className={styles.bottomBtnContainer}>
          <Button
            color="primary"
            className={styles.toggleAllBtn}
            onClick={handleSelection}
          >
            {result.length === selectedTransactions.length
              ? 'CLEAR ALL'
              : 'SELECT ALL'}
          </Button>
          <CustomButton
            onClick={toggleDownloadDialog}
            className={styles.downloadBtn}
          >
            DOWNLOAD
          </CustomButton>
        </div>
      )}
      <Dialog open={downloadDialogOpen} onClose={toggleDownloadDialog}>
        <DialogTitle>Download</DialogTitle>
        <Grid className={styles.dialogContainer}>
          <CustomButton
            onClick={() => handleDownload('pdf')}
            className={styles.downloadBtn}
          >
            Download PDF
          </CustomButton>
          <div className={styles.dialogBtnSeparator} />
          <CustomButton
            onClick={() => handleDownload('csv')}
            className={styles.downloadBtn}
          >
            Download CSV
          </CustomButton>
        </Grid>
        <Collapse in={alert}>
          <Alert severity="error">Please select atleast 1 transaction.</Alert>
        </Collapse>
      </Dialog>
      <FilterBottomDrawer
        open={filtering}
        onClose={toggleFiltering}
        values={filteredValues}
      />
    </div>
  );
};

export default Transactions;
