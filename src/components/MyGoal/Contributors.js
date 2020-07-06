import React, { Fragment } from 'react';
import { Avatar, Button } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';

export default function Contributors() {
    return (
        <Fragment>
            <Avatar className="contributor-owner"></Avatar>
            <AvatarGroup max={3} className="contributor-list">
                <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
                <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
                <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
                <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
            </AvatarGroup>
            <Button className="add-btn2">
                <ContributorAddIcon />
            </Button>
        </Fragment>
    );
}