import { Box, Typography } from '@material-ui/core';
import React, { Fragment } from 'react';

export interface ProgressLabelProps {
    percentage?: any;
}

const ProgressLabel: React.SFC<ProgressLabelProps> = (props) => {
    const { percentage } = props;
    return (
        <Fragment>
            {!isNaN(percentage) &&
                <Box display='flex' className={
                    percentage === 0 ?
                        'percentage-label notStarted' : percentage <= 5 ?
                            'percentage-label atRisk' : percentage <= 7 ?
                                'percentage-label lagging' : 'percentage-label completed'}>
                    <Typography>{percentage}%</Typography>
                </Box>
            }
        </Fragment>
    );
}


export default ProgressLabel;