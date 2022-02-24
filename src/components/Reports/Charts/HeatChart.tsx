/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Tooltip, Icon, List, ListItem } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { FavoriteIcon, FavoriteFillIcon, IndividualIcon, KrsIcon, ObjIcon } from '../svg/CommonSvgIcon';
import { KababIcon } from '../../Admin/svg/CommonSvgIcon';
import HeatChartTooltip from './HeatChartTooltip';

const HeatChart: React.FC<any> = (props: any) => {
	const { isOnHoverVisible = true } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	return (
		<Box className='heat-chart-area'>
			<List disablePadding>
				<ListItem>
					<Box
						className='team-report-card color-1'
						aria-haspopup='true'
						aria-owns={open ? 'mouse-over-popover' : undefined}
						//onClick={isOnHoverVisible && handleOpen}
						onMouseOver={isOnHoverVisible && handleOpen}
						onMouseLeave={isOnHoverVisible && handleClose}
					>
						<Typography variant='h3'>90%</Typography>
						<Typography variant='h5'>Project Department Project Department</Typography>
						<OKRButton icon={<FavoriteFillIcon />} className='favorite-icon'></OKRButton>
						{open && (
							<HeatChartTooltip
								{...props}
								open={open}
								setOpen={setOpen}
								anchorEl={anchorEl}
								setAnchorEl={setAnchorEl}
							/>
						)}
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
						<OKRButton icon={<FavoriteIcon />} className='favorite-icon'></OKRButton>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='team-report-card color-2'>
						<Typography variant='h3'>78%</Typography>
						<Typography variant='h5'>Project Department</Typography>
					</Box>
				</ListItem>
				<ListItem>
					<Box
						className='team-report-card color-3'
						onMouseOver={isOnHoverVisible && handleOpen}
						onMouseLeave={isOnHoverVisible && handleClose}
					>
						<Typography variant='h3'>50%</Typography>
						<Typography variant='h5'>Project Department</Typography>
						<OKRButton icon={<FavoriteIcon />} className='favorite-icon'></OKRButton>
						{open && (
							<HeatChartTooltip
								{...props}
								open={open}
								setOpen={setOpen}
								anchorEl={anchorEl}
								setAnchorEl={setAnchorEl}
							/>
						)}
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
						<OKRButton icon={<FavoriteIcon />} className='favorite-icon'></OKRButton>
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
						<OKRButton icon={<FavoriteIcon />} className='favorite-icon'></OKRButton>
					</Box>
				</ListItem>
			</List>
			<Box className='chart-legend-default'>
				<List component='ul' disablePadding>
					<ListItem>
						<Typography className='legend-cirlce color-5'></Typography>
						<Typography variant='body2'>0% - 20%</Typography>
					</ListItem>
					<ListItem>
						<Typography className='legend-cirlce color-4'></Typography>
						<Typography variant='body2'>20% - 40%</Typography>
					</ListItem>
					<ListItem>
						<Typography className='legend-cirlce color-3'></Typography>
						<Typography variant='body2'>40% - 60%</Typography>
					</ListItem>
					<ListItem>
						<Typography className='legend-cirlce color-2'></Typography>
						<Typography variant='body2'>60% - 80%</Typography>
					</ListItem>
					<ListItem>
						<Typography className='legend-cirlce color-1'></Typography>
						<Typography variant='body2'>80% - 100%</Typography>
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};

export default HeatChart;
