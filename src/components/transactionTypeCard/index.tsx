import React from 'react';
import { Card, Typography } from '@material-ui/core';
import Icon from '../icon';
import CardActionArea from '../cardActionArea';

interface Props {
  type:
    | 'Buy'
    | 'Sell'
    | 'Finance'
    | 'Tax'
    | 'Invest'
    | 'Deposit'
    | 'Insurance'
    | 'Services'
    | 'Other Expense'
    | 'Produce'
    | 'Returns & Discounts'
    | 'Grant'
    | 'Provision'
    | 'Warranty Cost'
    | 'Write-Off'
    | 'Show More'
    | string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const TransactionTypeCard: React.FC<Props> = ({
  type,
  onClick,
}): React.ReactElement => {
  const iconType = type.toLowerCase();
  return (
    <Card
      variant="outlined"
      style={{
        width: '156px',
        margin: '5px 0px',
      }}
    >
      <CardActionArea
        onClick={onClick}
        style={{
          display: 'flex',
          padding: '20px 10px 20px 20px',
          alignItems: 'center',
          justifyContent: 'space-between',
          verticalAlign: 'middle',
        }}
      >
        <Typography align="center" style={{ fontSize: '18px' }}>
          {type}
        </Typography>
        <Icon type={iconType} />
      </CardActionArea>
    </Card>
  );
};

export default TransactionTypeCard;
