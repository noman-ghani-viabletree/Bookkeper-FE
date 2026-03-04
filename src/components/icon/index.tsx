import React from 'react';


import SellIcon from '../../images/logo/sell.png';
import FinanceIcon from '../../images/logo/finance.png';
import InvestIcon from '../../images/logo/invest.png';
import TaxIcon from '../../images/logo/tax.png';
import MoreIcon from '../../images/logo/more.png';
import SuccessIcon from '../../images/logo/success.png';
import {Images} from "../../theme"

interface Props {
  type:
    | 'buy'
    | 'sell'
    | 'finance'
    | 'tax'
    | 'invest'
    | 'deposit'
    | 'insurance'
    | 'services'
    | 'other expense'
    | 'produce'
    | 'returns & discounts'
    | 'grant'
    | 'provision'
    | 'warranty cost'
    | 'write-off'
    | 'show more'
    | 'success'
    | string;
}

const Icon: React.FC<Props> = ({ type }): React.ReactElement | null => {
  switch (type) {
    case 'buy':
      return <img alt={type} src={Images.BuyIcon} />;
    case 'sell':
      return <img alt={type} src={Images.SellIcon} />;
    case 'finance':
      return <img alt={type} src={Images.FinanceIcon} />;
    case 'invest':
      return <img alt={type} src={Images.InvestIcon} />;
    case 'tax':
      return <img alt={type} src={Images.TaxIcon} />;
    case 'show more':
      return <img alt={type} src={Images.MoreIcon} />;
    case 'success':
      return <img alt={type} src={Images.SuccessIcon} />;
    default:
      return null;
  }
};

export default Icon;
