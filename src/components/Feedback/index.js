import React, { Fragment, useState, useRef } from 'react';
import { Drawer, IconButton, Popper, Grow, Paper, ClickAwayListener, MenuList, MenuItem } from '@material-ui/core';
import { KebabIcon } from '../../config/svg/MyGoalSvg';
import AskFeedback from '../Feedback/AskFeedback';
import GiveFeedback from '../Feedback/GiveFeedback';
import ViewFeedback from '../Feedback/ViewFeedback';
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
    const handleAskFeedback = (e) => {
        e.stopPropagation();
        setOpenAskFeedback(true);
        setOpenGiveFeedback(false);
        setOpenViewFeedback(false);
    };
    const handleGiveFeedback = (e) => {
        e.stopPropagation();
        setOpenGiveFeedback(true);
        setOpenAskFeedback(false);
        setOpenViewFeedback(false);
    };
    const handleViewFeedback = (e) => {
        e.stopPropagation();
        setOpenViewFeedback(true);
        setOpenGiveFeedback(false);
        setOpenAskFeedback(false);
    };
    const handleFeedbackClose = (e) => {
        e.stopPropagation();
        setOpenAskFeedback(false);
        setOpenGiveFeedback(false);
        setOpenViewFeedback(false);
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
                <AskFeedback isAskFeedback={true} {...props} />
            </Drawer>
            <Drawer className='feedback-drawer' anchor='right' open={openGiveFeedback}>
                <IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
                    <RightArrowIcon />
                </IconButton>
                <AskFeedback isAskFeedback={false} {...props} />
            </Drawer>
            <Drawer className='feedback-drawer' anchor='right' open={openViewFeedback}>
                <IconButton className='drawer-close-btn' onClick={handleFeedbackClose}>
                    <RightArrowIcon />
                </IconButton>
                <ViewFeedback />
            </Drawer>
        </Fragment>
    );
}
