import { Button, withStyles } from '@material-ui/core';

export default withStyles(() => ({
  root: {
    color: '#fff',
    backgroundColor: '#1bb55c',
    '&:hover': {
      backgroundColor: '#19a754',
    },
    padding: '15px 0px',
    fontWeight: 700,
  },
}))(Button);
