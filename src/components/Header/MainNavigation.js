import React from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem } from '@material-ui/core';

export default function MainNavigation() {
    return (
        <MenuList>
            <MenuItem className="home active"><Link to={'/#'}>Home</Link></MenuItem>
            <MenuItem><Link to={'/#'}>My Goals</Link></MenuItem>
            <MenuItem><Link to={'/#'}>Alignment Map</Link></MenuItem>
            <MenuItem><Link to={'/#'}>Feedback</Link></MenuItem>
            <MenuItem><Link to={'/#'}>People</Link></MenuItem>
        </MenuList>
    );
}