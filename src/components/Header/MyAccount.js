import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Button, MenuList, MenuItem } from '@material-ui/core';
import ExpandMore from '@material-ui/icons/ExpandMore';

export default function MyAccount() {
    const [openList, setOpenList] = useState(false);
    const handleClick = () => {
        setOpenList(true);
    };
    return (
        <div className="user-tab">
            <Button type="button" onClick={handleClick}><Avatar /></Button>
            {/* <MenuList id="menu-list-grow">
                <MenuItem className="profile-btn"><Link to={'#'}>Profile</Link></MenuItem>
                <MenuItem className="logout-btn">Logout</MenuItem>
            </MenuList> */}
        </div>
    );
}