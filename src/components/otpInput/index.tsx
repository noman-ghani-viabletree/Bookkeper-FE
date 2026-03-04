import React from 'react';
import { InputBase, makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  input: {
    textAlign: 'center',
    border: '1px solid #949494',
    borderRadius: '5px',
    height: 44,
    width: 216,
    margin: '0px 4px',
    fontSize: 16,
    '&:focus': {
      border: '1px solid #003A63',
    },
    '&:valid': {
      border: '1px solid #003A63',
    },
  },
});
const OtpInput = React.forwardRef((_, ref: any) => {
  const classes = useStyles();

  return (
    <InputBase
      inputRef={ref}
      required
      classes={{ input: classes.input }}
      type="number"
      name="otp"
    />
  );
});

export default OtpInput;
