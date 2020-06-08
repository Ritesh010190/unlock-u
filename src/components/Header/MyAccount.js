import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, ClickAwayListener, MenuList, MenuItem, Popper, Grow, IconButton, Paper } from '@material-ui/core';
import { ProfileIcon, LogOutIcon } from '../../config/svg/ProfileSvg';

export default function MyAccount() {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);
    const handleToggle = () => {
        setOpen((prev) => !prev);
    };

    const handleClose = event => {
        if (anchorRef.current && anchorRef.current.contains(event.target)) {
            return;
        }
        setOpen(false);
    };

    return (
        <div className="user-tab">
            <IconButton className="profile-btn" type="button" ref={anchorRef} aria-controls={open ? 'menu-list-grow' : undefined} onClick={handleToggle}><Avatar /></IconButton>
            <Popper open={open} anchorEl={anchorRef.current} transition disablePortal>
                {({ TransitionProps, placement }) => (
                    <Grow
                        {...TransitionProps}
                        style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
                    >
                        <Paper className="">
                            <ClickAwayListener onClickAway={handleClose}>
                                <MenuList id="menu-list-grow">
                                    <MenuItem className="profile-btn"><Link to={'#'}><ProfileIcon /> Profile</Link></MenuItem>
                                    <MenuItem className="logout-btn"><LogOutIcon /> Logout</MenuItem>
                                </MenuList>
                            </ClickAwayListener>
                        </Paper>
                    </Grow>
                )}
            </Popper>
        </div>
    );
}