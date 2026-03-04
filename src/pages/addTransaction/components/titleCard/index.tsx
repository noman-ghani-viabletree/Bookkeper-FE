import React from 'react';
import { Card } from '@material-ui/core';
import { CardActionArea } from '../../../../components';

import styles from './index.module.css';

interface Props {
  title: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const TitleCard: React.FC<Props> = ({ title, onClick }): React.ReactElement => {
  return (
    <Card variant="outlined" className={styles.container}>
      <CardActionArea
        onClick={onClick}
        style={{
          padding: '22px 0px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <p className={styles.title}>{title}</p>
      </CardActionArea>
    </Card>
  );
};

export default TitleCard;
