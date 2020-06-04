import React from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem } from '@material-ui/core';
import { ReportsIcon, AdminIcon, MarketPlaceIcon, LearningIcon, TimelinesIcon, SettingsIcon, HelpIcon, GuidedTourIcon } from '../../config/svg/DrawerSvg';

export default function DrawerList() {
    return (
        <MenuList className="drawer-link-list">
            <MenuItem className="">
                <Link to={'/#'}>
                    <AdminIcon />
                    Admin
                </Link>
            </MenuItem>
            <MenuItem className="">
                <Link to={'/#'}>
                    <ReportsIcon />
                    Reports
                </Link>
            </MenuItem>
            <MenuItem className="">
                <Link to={'/#'}>
                    <MarketPlaceIcon />
                    Marketplace
                </Link>
            </MenuItem>
        </MenuList>
    );
}