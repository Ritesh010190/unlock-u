import React, { Fragment, useState, useRef, useEffect } from 'react';
import { Drawer, IconButton, Popper, Grow, Paper, ClickAwayListener, MenuList, MenuItem } from '@material-ui/core';
import { KebabIcon } from '../../config/svg/MyGoalSvg';
import AskFeedback from '../Feedback/AskFeedback';
import ViewFeedback from '../Feedback/ViewFeedback';
import { SystemAlert } from '../Common/SystemAlert';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';

const FeedbackMenu = (props) => {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);
    const handleToggle = (e) => {
        e.stopPropagation();
        setOpen((prev) => !prev);
    };
    const handleClose = (event) => {
        if (anchorRef.current && anchorRef.current.contains(event.target)) {
            return;
        }
        event.stopPropagation();
        setOpen(false);
    };
    return (
        <Fragment>
            <IconButton
                ref={anchorRef}
                aria-controls={open ? 'menu-list-grow' : undefined}
                aria-haspopup='true'
                onClick={handleToggle}
            >
                <KebabIcon />
            </IconButton>
            <Popper className='feedback-menu-list' open={open} anchorEl={anchorRef.current} transition>
                {({ TransitionProps, placement }) => (
                    <Grow
                        {...TransitionProps}
                        style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
                    >
                        <Paper>
                            <ClickAwayListener onClickAway={handleClose}>
                                <MenuList autoFocusItem={open} id='menu-list-grow'>
                                    <MenuItem onClick={props.handleAskFeedback}>Ask Feedback</MenuItem>
                                    <MenuItem onClick={props.handleGiveFeedback}>Give Feedback</MenuItem>
                                    <MenuItem onClick={props.handleViewFeedback}>View Feedback</MenuItem>
                                    <MenuItem onClick={handleClose}>Request 1:1</MenuItem>
                                </MenuList>
                            </ClickAwayListener>
                        </Paper>
                    </Grow>
                )}
            </Popper>
        </Fragment>
    );
};

export default function Feedback(props) {
    const [openAskFeedback, setOpenAskFeedback] = useState(false);
    const [openGiveFeedback, setOpenGiveFeedback] = useState(false);
    const [openViewFeedback, setOpenViewFeedback] = useState(false);
    const [openAlert, setOpenAlert] = useState({ type: '', message: '', open: false });
    const { giveFeedbackStatus, askFeedbackStatus, resetFeedback } = props;

    useEffect(() => {
        if (giveFeedbackStatus === 'success') {
            setOpenAlert({ type: 'success', message: 'Feedback has given successfully', open: true });
        } else if (giveFeedbackStatus === 'error') {
            setOpenAlert({ type: 'error', message: 'Error while giving feedback', open: true });
        }

        return () => {
            resetFeedback();
        };
    }, [giveFeedbackStatus]);

    useEffect(() => {
        if (askFeedbackStatus === 'success') {
            setOpenAlert({ type: 'success', message: 'Feedback has requested successfully', open: true });
        } else if (askFeedbackStatus === 'error') {
            setOpenAlert({ type: 'error', message: 'Error while requesting feedback', open: true });
        }

        return () => {
            resetFeedback();
        };
    }, [askFeedbackStatus]);

    const handleClose = () => {
        setOpenAlert({ type: '', message: '', open: false });
    };

    const handleAskFeedback = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenAskFeedback(true);
        setOpenGiveFeedback(false);
        setOpenViewFeedback(false);
    };
    const handleGiveFeedback = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenGiveFeedback(true);
        setOpenAskFeedback(false);
        setOpenViewFeedback(false);
    };
    const handleViewFeedback = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenViewFeedback(true);
        setOpenGiveFeedback(false);
        setOpenAskFeedback(false);
    };
    const handleFeedbackClose = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpenAskFeedback(false);
        setOpenGiveFeedback(false);
        setOpenViewFeedback(false);

        //=== on close right section 
        //=== reset feedback data 
        resetFeedback();
    };
    return (
        <Fragment>
            <FeedbackMenu
                handleAskFeedback={handleAskFeedback}
                handleGiveFeedback={handleGiveFeedback}
                handleViewFeedback={handleViewFeedback}
            />
            <Drawer className='feedback-drawer' anchor='right' open={openAskFeedback}>
                <IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
                    <RightArrowIcon />
                </IconButton>
                <AskFeedback isAskFeedback={true} {...props} handleFeedbackClose={handleFeedbackClose} />
            </Drawer>
            <Drawer className='feedback-drawer' anchor='right' open={openGiveFeedback}>
                <IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
                    <RightArrowIcon />
                </IconButton>
                <AskFeedback isAskFeedback={false} {...props} handleFeedbackClose={handleFeedbackClose} />
            </Drawer>
            <Drawer className='feedback-drawer' anchor='right' open={openViewFeedback}>
                <IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
                    <RightArrowIcon />
                </IconButton>
                <ViewFeedback {...props} handleFeedbackClose={handleFeedbackClose} />
            </Drawer>
            {openAlert.open && (
                <SystemAlert
                    severity={openAlert.type}
                    message={openAlert.message}
                    open={openAlert.open}
                    handleClose={handleClose}
                />
            )}
        </Fragment>
    );
}
