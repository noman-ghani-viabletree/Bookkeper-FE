import { GET_TRANSACTIONS } from './ActionTypes';
import DataHandler from '../services/DataHandler';
import toLower from 'lodash/toLower';

export const getTransactionsRequest = () => {
  return {
    type: GET_TRANSACTIONS.REQUEST,
  };
};
export const getTransactionsSuccess = (data) => {
  debugger;
  const modTransactions = [];
  const transactions = [];
  data.forEach((item) => {
    if (!modTransactions[item.index - 1]) modTransactions.push([]);
    modTransactions[item.index - 1].push(item);
  });
  modTransactions.forEach((item) => {
    let amount = 0;
    let name = 'NA';
    const { id, createdAt, type } = item[0];
    console.log(item[0]);
    item.forEach((x) => {
      if (x.creditLabel === '---')
        amount += parseFloat(x.transactionAmount.split(',').join(''));
      if (x.additionalData) {
        if (x.additionalData[0].array) {
          let assigned = false;
          x.additionalData[0].array.forEach((arrayItem) => {
            const key = Object.keys(arrayItem)[0];

            if (
              (key.split('Name').join('') !== key ||
                key.split('name').join('') !== key) &&
              !assigned
            ) {
              name = x.additionalData[0][key];
              assigned = true;
            }
          });
        } else {
          Object.keys(x.additionalData).forEach((key) => {
            if (
              key.split('Name').join('') !== key ||
              key.split('name').join('') !== key
            )
              name = x.additionalData[0][key];
          });
        }
      }
    });
    const modItem = [
      { amount, name, type: toLower(type), date: createdAt, id },
    ].concat(item);
    transactions.push(modItem);
  });

  return {
    type: GET_TRANSACTIONS.SUCCESS,
    transactions,
  };
};
