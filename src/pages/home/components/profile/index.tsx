/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/jsx-props-no-spreading */
import React, { useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { connect } from 'react-redux';
import {
  Drawer,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
  ListItemText,
  TextField,
  Dialog,
  Button as MatButton,
} from '@material-ui/core';
import {
  AddAPhoto as AddAPhotoIcon,
  Close as CloseIcon,
  Edit as EditIcon,
  ExitToApp as ExitToAppIcon,
} from '@material-ui/icons';
import {logoutUser,setName,setMobile,setWork,updateUserRequest} from "../../../../actions/UserActions"
import styles from './index.module.css';
import s3Upload from '../../../../services/s3Upload';
import { Button } from '../../../../components';
import { Images } from '../../../../theme';

interface CardProps {
  name: string;
  city:string;
  phone: string;
  work: string;
  picture: string;
  toa: boolean;
}

interface EditDrawerProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  name: string;
  onChange: (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => void;
  value: string | null;
}

const EditDrawer: React.FC<EditDrawerProps> = ({
  open,
  setOpen,
  onClick,
  name,
  onChange,
  value,
}) => {
  const handleDrawer = () => {
    setOpen(false);
  };
  return (
    <Drawer anchor="bottom" open={open} onClose={handleDrawer}>
      <DialogTitle className={styles.editDrawerDialogTitle}>
        <IconButton onClick={handleDrawer} className={styles.closeIcon}>
          <CloseIcon />
        </IconButton>
        {name === 'phone'
          ? 'Edit phone (do NOT enter country code)'
          : `Edit ${name}`}
      </DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          variant="outlined"
          value={value}
          onChange={onChange}
          style={{ marginBottom: '56px' }}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClick}
          variant="contained"
          size="small"
          color="primary"
          fullWidth
        >
          SAVE
        </Button>
      </DialogActions>
    </Drawer>
  );
};

const ProfileCard: React.FC<CardProps> = ({
  name,
  city,
  phone,
  work,
  picture,
  toa
}): JSX.Element => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const {  userName, countryCode, email, } = useSelector(
    (state: any) => state.user,
  );
  const ref = useRef<HTMLInputElement>(null);
  const handleUpload = () => {
    if (ref) ref.current?.click();
  };

  const handleInputChange: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void = (e) => {
    if (e.target.files?.length) setOpen(true);
  };

  const handleS3Upload = async () => {
    try {
      if (ref.current?.files) {
        const res = await s3Upload(userName, ref.current?.files[0]);
        dispatch(updateUserRequest({ name,city,work,picture:res.location,toa }));
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }
    setOpen(false);
  };

  return (
    <>
      <Dialog
        open={open}
        className={styles.uploadBtnDialog}
        onClose={() => setOpen(false)}
      >
        <DialogTitle>Upload Image</DialogTitle>
        <DialogContent>
          <Button className={styles.uploadBtn} onClick={handleS3Upload}>
            <p>
              Upload{' '}
              {ref.current?.files &&
                ref.current?.files[0] &&
                ref.current?.files[0].name}
            </p>
          </Button>
        </DialogContent>
      </Dialog>
      <Grid className={`${styles.profileCardContainer} bg-background`}>
        <Grid className={styles.profileCardPictureContainer}>
          <div className={`bg-primary ${styles.profileCardImage}`}>
            <img src={picture} alt="profile-pic" />
          </div>
          <input
            ref={ref}
            accept="image/*"
            id="profile-image-upload"
            type="file"
            onChange={handleInputChange}
          />
          <label htmlFor="profile-image-upload">
            <button
              onClick={handleUpload}
              type="button"
              className={styles.profileIcon}
            >
              <AddAPhotoIcon
                htmlColor="#fff"
                fontSize="small"
                className={styles.profileIco}
              />
            </button>
          </label>
        </Grid>
        <Grid className={styles.detailContainer}>
          <p className={styles.detailWork}>{work}</p>
          <div>
            <p className={styles.detailName}>{email}</p>
            <p className={styles.detailName}>{name}</p>
            {/* ENABLE - OTP */}
            <p className={styles.detailName}>
              {countryCode}-{phone}
            </p>
          </div>
        </Grid>
      </Grid>
    </>
  );
};

type ProfileTypes = 'name' | 'phone' | 'work';

const GenerateIcon = (iconName: ProfileTypes) => {
  switch (iconName) {
    case 'name':
      return <img src={Images.UserOutlined} alt="user-outlined" />;
    case 'phone':
      return <img src={Images.PhoneOutlined} alt="phone-outlined" />;
    case 'work':
      return <img src={Images.Briefcase} alt="briefcase" />;
    default:
      return <img src={Images.UserOutlined} alt="user-outlined" />;
  }
};

const Profile: React.FC = (): JSX.Element => {
  // ENABLE - OTP
  const ListItems: Array<ProfileTypes> = ['name', 'work', 'phone'];
  // const ListItems: Array<ProfileTypes> = ['name', 'work'];
  const dispatch = useDispatch();
  const { name,city, work, picture,toa,countryCode,mobile } = useSelector(
    (state: any) => state.user,
  );
  const profile = {
    name,
    city,
    phone: `${mobile}`,
    work,
    picture,
    toa
  };
  const [open, setOpen] = useState(false);
  const [editable, setEditable] = useState<ProfileTypes>('name');
  const [text, setText] = useState<string | null>(null);

  const handleOpen = (id: ProfileTypes) => {
    setEditable(id);
    setText(profile[id]);
    setOpen(true);
  };

  const handleSave = () => {
    if (editable === 'name') {
      dispatch(setName(text));
      dispatch(updateUserRequest({ name: text , city,work,picture,toa }));
    } else if (editable === 'work') {
      dispatch(setWork(text));
      dispatch(updateUserRequest({name,city, work: text,picture,toa }));
    } else if (editable === 'phone') {
      dispatch(setMobile(text));
      dispatch(updateUserRequest({ mobile: text }));
    }
    setOpen(false);
  };

  return (
    <Grid className={`bg-gradient ${styles.container}`}>
      <EditDrawer
        open={open}
        setOpen={setOpen}
        name={editable}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onClick={handleSave}
      />
      <Grid className={styles.containerProfile}>
        <ProfileCard {...profile} />
      </Grid>
      <Grid item xs={12} className={`bg-background ${styles.listContainer}`}>
        <List>
          {ListItems.map((item, index) => (
            <>
              <ListItem style={{ margin: '10px 0px' }}>
                <ListItemAvatar>{GenerateIcon(item)}</ListItemAvatar>
                <ListItemText>
                  <p className={styles.listText}>
                    {item === 'phone' && `${countryCode}-`}
                    {profile[item]}
                  </p>
                </ListItemText>
                <ListItemSecondaryAction>
                  <IconButton edge="end" onClick={() => handleOpen(item)}>
                    <EditIcon htmlColor="#1BB55C" />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
              {index !== ListItems.length - 1 && (
                <Divider variant="inset" component="li" />
              )}
            </>
          ))}
        </List>
        <Grid className={styles.logout}>
          <MatButton onClick={() => dispatch(clearLS())}>
            <ExitToAppIcon />
            Logout
          </MatButton>
        </Grid>
      </Grid>
    </Grid>
  );
};

const mapStateToProps = ({}) => ({});
const actions = {logoutUser,setName,setMobile,setWork,updateUserRequest};
export default connect(
  mapStateToProps,
  actions,
)(Profile);
