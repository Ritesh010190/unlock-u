import React, { useEffect } from 'react';
import { Box, Slider, Typography } from '@material-ui/core';
import '../../../styles/dashboard.scss';
import './style.scss';
import { ProfileIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';

export const Dashboard: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<Box className='progress-cards'>
			<Box className='progress-main-card'>
				<Box className='progress-card-top'>
					<Box className='progress-card-title'>
						<Typography variant='h2'>{t('myProgressLabel')}</Typography>
						<Typography variant='h2'>72%</Typography>
					</Box>
					<Box className='progress-bar'>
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
					<Typography className='bold-text' variant='h3'>
						05%
					</Typography>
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
			<Box className='progress-card'>
				<Box className='progress-card-top'>
					<Typography className='bold-text' variant='h3'>
						55%
					</Typography>
					<Typography variant='h3'>Lagging</Typography>
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='okrs-count'>
						<Typography variant='body2'>OKRs</Typography>
						<Typography variant='h5'>03</Typography>
					</Box>
					<Box className='progress-bar'>
						<Slider aria-label='' valueLabelDisplay='off' marks={false} disabled />
					</Box>
				</Box>
			</Box>
			<Box className='progress-card'>
				<Box className='progress-card-top'>
					<Typography className='bold-text' variant='h3'>
						12%
					</Typography>
					<Typography variant='h3'>At Risk</Typography>
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='okrs-count'>
						<Typography variant='body2'>OKRs</Typography>
						<Typography variant='h5'>01</Typography>
					</Box>
					<Box className='progress-bar'>
						<Slider aria-label='' valueLabelDisplay='off' marks={false} disabled />
					</Box>
				</Box>
			</Box>
			<Box className='progress-card'>
				<Box className='progress-card-top'>
					<Typography className='bold-text' variant='h3'>
						Not Started
					</Typography>
					<Typography variant='h5'>Quickly Start to achieve your Objective(s)</Typography>
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='okrs-count'>
						<Typography variant='body2'>OKRs</Typography>
						<Typography variant='h5'>03</Typography>
					</Box>
					<Box className='progress-bar'>
						<Slider aria-label='' valueLabelDisplay='off' marks={false} disabled />
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
