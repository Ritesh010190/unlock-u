import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import './style.scss';
import { getTime } from '../../../../config/utils';

export const OkrProgressBar: React.FC<any> = (props) => {
	const { okr, type } = props;
	return (
		<Fragment>
			<Box className='obj-progress'>
				<Typography>{okr.score}%</Typography>
				<Typography variant='body2'>
					Updated {type === 'okr' ? getTime(okr.goalProgressTime) : getTime(okr.krProgressTime)}
				</Typography>
			</Box>
		</Fragment>
	);
};
