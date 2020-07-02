import React, { Fragment } from 'react';
import { Button, Typography } from '@material-ui/core';
import '../../styles/mygoal.scss';
import { DownloadIcon, AddIcon } from '../../config/svg/MyGoalSvg';

export default function MyGoalHead() {
    return (
        <Fragment>
            <div className="no-goal-head">
                <div className="goal-head-action">
                    <Button className='download-btn' color='primary'>
                        <DownloadIcon />
                    </Button>
                    <Button className='add-btn' color='primary'>
                        <AddIcon />
                    </Button>
                </div>
            </div>
            {/* <div className='my-goal-head'>
                <div className="">
                    <Typography variant='h2'>My Goals</Typography>
                </div>
                <div className="goal-head-action">
                    <Button className='download-btn' color='primary'>
                        <DownloadIcon />
                    </Button>
                    <Button className='add-btn' color='primary'>
                        <AddIcon />
                    </Button>
                </div>
            </div> */}
        </Fragment>
    );
}
