import React from 'react';
import { Box, Slider, Typography } from '@material-ui/core';
import '../../../styles/dashboard.scss';
import './style.scss';
import { ProfileIcon } from '../../../config/svg/CommonSvg';

export const Dashboard: React.FC<any> = (props) => {
	return (
		<Box className='progress-cards'>
			<Box className='progress-main-card'>
				<Box className='progress-card-top'>
					<Box className='progress-card-title'>
						<Typography variant='h2'>My Progress</Typography>
						<Typography variant='h2'>72%</Typography>
					</Box>
					<Box className='progress-bar-main'>
						<Slider aria-label='' valueLabelDisplay='off' marks={false} disabled />
					</Box>
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='okr-counts-text'>
						<Typography variant='body2'>4 Objectives</Typography>
						<Typography variant='body2'>15 Key Results</Typography>
					</Box>
					<Box className='user-count-txt'>
						<ProfileIcon />
						<Typography variant='body2'>12</Typography>
					</Box>
				</Box>
			</Box>
			<Box className='progress-card'>
				<Box className='progress-card-top'>
					<Typography variant='h3'>05%</Typography>
					<Typography variant='h3'>On Track</Typography>
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='okrs-count'>
						<Typography variant='body2'>OKRs</Typography>
						<Typography variant='h5'>02</Typography>
					</Box>
					<Box className='progress-bar'>
						<Slider aria-label='' valueLabelDisplay='off' marks={false} disabled />
					</Box>
				</Box>
			</Box>
			<Box className='progress-card'></Box>
			<Box className='progress-card'></Box>
			<Box className='progress-card'></Box>
		</Box>
	);
};
