import React from 'react';

import { Grid, IconButton } from '@material-ui/core';
import { KeyboardBackspace } from '@material-ui/icons';
import CancelIcon from '@material-ui/icons/Cancel';

interface Props {
  onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  onCrossClick: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => void;
}

const Nav: React.FC<Props> = ({ onClick, onCrossClick }): JSX.Element => {
  return (
    <Grid container justify="space-between" style={{ padding: '16px 0px' }}>
      <IconButton size="medium" onClick={onClick}>
        <KeyboardBackspace />
      </IconButton>
      <IconButton size="medium" onClick={onCrossClick}>
        <CancelIcon />
      </IconButton>
    </Grid>
  );
};

export default Nav;
