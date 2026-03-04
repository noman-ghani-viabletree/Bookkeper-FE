import { CardActionArea, withStyles } from '@material-ui/core';

export default withStyles(() => ({
  root: {
    backgroundColor: '#fff',
    '&:hover': {
      backgroundColor: '#003A63',
      color: '#fff',
    },
  },
}))(CardActionArea);
