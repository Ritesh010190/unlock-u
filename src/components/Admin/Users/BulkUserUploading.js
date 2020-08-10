import React, { Component } from 'react'
import { Typography, Button } from '@material-ui/core';
import Bin from '../../../images/bin.svg';
import GreyBin from '../../../images/grey-bin.svg';
import BinLarge from '../../../images/bin-lg.png';
import AlertIcon from '../../../images/alert-icon.svg';
import DeleteIcon from '../../../images/delete-red.png';
import BlueDelete from '../../../images/blue-delete.svg';
import BlueTick from '../../../images/blue-tick-icon.svg';
import GreenDelete from '../../../images/green-delete.svg';
import GreenThumbsUp from '../../../images/green-thumbs-up.svg';
import Ellipse from '../../../images/ellipse-circle.png';
import { makeStyles } from '@material-ui/core/styles';
import Modal from '@material-ui/core/Modal';
import Backdrop from '@material-ui/core/Backdrop';
import Fade from '@material-ui/core/Fade';

const useStyles = makeStyles((theme) => ({
    modal: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: '9999 !important'
    },
    paper: {
      backgroundColor: theme.palette.background.paper,
      border: '2px solid #000',
      boxShadow: theme.shadows[5],
      padding: theme.spacing(2, 4, 3),
    },
  }));

  export default function BulkUserUploading() {
    const classes = useStyles();
    const [open, setOpen] = React.useState(false);

    const handleOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };
    return (
        <div className='uploading-content'>
            <div className="uploading-bar">
                <div className="bar">
                    <div className="success"></div>
                    <div className='inner-bar'>
                        <Typography>
                            File Name: UserInfoProLearning_June082020.xsl
                        </Typography>
                        <Button className='delete-icon'>
                            <img src={Bin} onClick={handleOpen} />
                        </Button>
                    </div>
                </div>
                <div className="bar">
                    <div className="uploading">
                        <Typography>89%</Typography>
                    </div>
                    <div className='inner-bar'>
                        <Typography>
                            File Name: UserInfoProLearning_June082020.xsl
                        </Typography>
                        <Button className='delete-icon'>
                            <img src={GreyBin} onClick={handleOpen}  />
                        </Button>
                    </div>
                </div>
            </div>
            <div className='confirm-alert-box'>
                <div className='alert-inner-box failed'>
                    <Typography> <img src={AlertIcon} /> Report has failed</Typography>
                    <Button className='delete-icon'>
                            <img src={DeleteIcon} />
                    </Button>
                </div>
                <div className='alert-inner-box saved-auto'>
                    <Typography> <img src={BlueTick} /> Action saved automatically</Typography>
                    <Button className='delete-icon'>
                            <img src={BlueDelete} />
                    </Button>
                </div>
                <div className='alert-inner-box success'>
                    <Typography> <img src={GreenThumbsUp} /> The file(s) has been added.</Typography>
                    <Button className='delete-icon'>
                            <img src={GreenDelete} />
                    </Button>
                </div>
            </div>
            <Modal
                aria-labelledby="transition-modal-title"
                aria-describedby="transition-modal-description"
                className='bulk-user-delete-modal'
                open={open}
                onClose={handleClose}
                closeAfterTransition
                BackdropComponent={Backdrop}
                BackdropProps={{
                timeout: 500,
                }}
            >
                <Fade in={open}>
                <div className={classes.paper}>
                    <div className='delete-icon'>
                        <img src={BinLarge} /> <img src={Ellipse} className='ellipse' />
                    </div>
                    <p id="transition-modal-description">Are you sure you want to delete the file?</p>
                    <div className='action-btn'>
                        <Button className='btn1'>Yes</Button>
                        <Button className='btn2'>No</Button>
                    </div>
                </div>
                </Fade>
            </Modal>
        </div>
    )
}

