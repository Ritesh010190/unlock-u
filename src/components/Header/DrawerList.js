import React from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem } from '@material-ui/core';

export default function DrawerList() {
    return (
        <MenuList className="drawer-link-list">
            <MenuItem className="">
                <Link to={'/#'}>Admin</Link>
            </MenuItem>
            <MenuItem className="">
                <Link to={'/#'}>Reports</Link>
            </MenuItem>
            <MenuItem className="">
                <Link to={'/#'}>Marketplace</Link>
            </MenuItem>
        </MenuList>
    );
}