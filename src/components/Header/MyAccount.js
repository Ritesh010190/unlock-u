import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, ClickAwayListener, MenuList, MenuItem, Popper, Grow, IconButton, Paper } from '@material-ui/core';
import { ProfileIcon, LogOutIcon } from '../../config/svg/ProfileSvg';

export default function MyAccount(props) {

    const userDetail = JSON.parse(localStorage.getItem('userDetail'));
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

    const logoutUser = () => {
        props.logoutAction();
        localStorage.clear();
        window.location.reload();
    }

    return (
        <div className="user-tab">
            <IconButton className="profile-btn" type="button" ref={anchorRef} aria-controls={open ? 'menu-list-grow' : undefined} onClick={handleToggle}>
                {userDetail && userDetail.imagePath ?
                    <Avatar src={userDetail.imagePath} />
                    :
                    <Avatar>
                        {userDetail &&
                            `${userDetail.firstName ? userDetail.firstName.charAt(0) : ''}${userDetail.lastName ?
                                userDetail.lastName.charAt(0) : ''}`
                        }
                    </Avatar>
                }
            </IconButton>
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
                                    <MenuItem className="logout-btn" onClick={logoutUser}><LogOutIcon /> Logout</MenuItem>
                                </MenuList>
                            </ClickAwayListener>
                        </Paper>
                    </Grow>
                )}
            </Popper>
        </div>
    );
}