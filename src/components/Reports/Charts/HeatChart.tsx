/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Tooltip, Icon, List, ListItem } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { FavoriteIcon } from '../svg/CommonSvgIcon';

const HeatChart: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='heat-chart-area'>
			<List disablePadding>
				<ListItem>
					<Box className='team-report-card color-1'>
						<Typography variant='h3'>90%</Typography>
						<Typography variant='h5'>Project Department Project Department</Typography>
						<OKRButton icon={<FavoriteIcon />} className='favorite-icon'></OKRButton>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-1'>
						<Typography variant='h3'>89%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-1'>
						<Typography variant='h3'>88.50%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-2'>
						<Typography variant='h3'>79%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-2'>
						<Typography variant='h3'>78%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-3'>
						<Typography variant='h3'>50%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-3'>
						<Typography variant='h3'>51%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-4'>
						<Typography variant='h3'>35%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-4'>
						<Typography variant='h3'>32%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-5'>
						<Typography variant='h3'>20%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-5'>
						<Typography variant='h3'>15%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
			</List>
		</Box>
	);
};

export default HeatChart;
