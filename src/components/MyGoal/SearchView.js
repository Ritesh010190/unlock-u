import React from 'react';
import { Avatar, Typography, Link, List, ListItem } from '@material-ui/core';
import { BackArrow } from '../../config/svg/MyGoalSvg';

export default function SearchView() {
    return (
        <div className="view-people-info">
            <Avatar alt="Sundeep Pardal" src="../../images/user-img.png" className='view-people-img' />
            <div className="view-people-details">
                <div className="back-to-main">
                    <Typography>
                        <Link><BackArrow /> Back</Link> You are watching Sundeep's Objectives.
                    </Typography>
                </div>
                <div className="view-profile-user">
                    <Typography variant="h4">Sundeep Singh Pardal</Typography>
                    <List>
                        <ListItem>Designation</ListItem>
                        <ListItem>Department</ListItem>
                        <ListItem>Team</ListItem>
                    </List>
                </div>
                <List className="view-profiles-okrs">
                    <ListItem>72% Score</ListItem>
                    <ListItem>5 Objectives</ListItem>
                    <ListItem>14 Key Results</ListItem>
                </List>
                <List className="view-profile-progress">
                    <ListItem className="notStarted">
                        <Typography variant="span">3</Typography>
                        <Typography>Not Started</Typography>
                    </ListItem>
                    <ListItem className="atRisk">
                        <Typography variant="span">3</Typography>
                        <Typography>At Risk</Typography>
                    </ListItem>
                    <ListItem className="lagging">
                        <Typography variant="span">14</Typography>
                        <Typography>Lagging</Typography>
                    </ListItem>
                    <ListItem className="onTrack">
                        <Typography variant="span">3</Typography>
                        <Typography>Completed</Typography>
                    </ListItem>
                </List>
            </div>
        </div>
    );
}