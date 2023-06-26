import React, { useState, useEffect } from 'react';
import {
	Avatar,
	Badge,
	Box,
	ClickAwayListener,
	Collapse,
	Fade,
	Grow,
	Paper,
	Popper,
	Slide,
	Slider,
	Typography,
	Zoom,
} from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { LeftArrow, RightArrowIcon } from '../../config/svg/ArrowSvg';

export const OKRListProgressBar: React.FC<any> = (props) => {
	const { setOpenProgressDetail, openProgressDetail, setAnchorEl, anchorEl } = props;
	// const [openProgressDetail, setOpenProgressDetail] = useState(false);
	// const [anchorEl, setAnchorEl] = useState(null);
	const handleToggle = (e: any) => {
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenProgressDetail((previousOpen: any) => !previousOpen);
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenProgressDetail(false);
	};
	return (
		<Box className='okr-list-progressbar'>
			<div
				className={`okr-list-progressbar-inner ${openProgressDetail ? 'progressbar-active' : ''}`}
				onClick={handleToggle}
			>
				<Box className='okr-list-progress-head'>
					<Box className='contributor-avatar-section'>
						<Badge color='primary' badgeContent={<Typography component='span'>+5</Typography>}>
							<Avatar>SG</Avatar>
						</Badge>
					</Box>
					<Box className='progress-bar-section'>
						<Box className='kr-progress-top'>
							<Typography variant='h6'>$ 0</Typography>
							{openProgressDetail ? (
								<Typography variant='h6' className='full-format'>
									$ 5,000,000
								</Typography>
							) : (
								<Typography variant='h6'>$ 5M</Typography>
							)}
						</Box>
						<Box className='progress-slider'>
							<Slider
								aria-label={'MyGoalProgressSlider'}
								//style={{ color }}
								value={0}
								valueLabelDisplay='off'
								marks={false}
								step={10}
							/>
							<Box className='progress-info'>
								<Typography variant='h2'>
									0<sup>%</sup>
								</Typography>
							</Box>
						</Box>
						<Box className='kr-progress-bottom'>
							{openProgressDetail ? <></> : <Typography variant='h6'>3 days ago</Typography>}
							{openProgressDetail ? <Typography variant='h6'>$ 5,000,000</Typography> : <></>}
						</Box>
					</Box>
					<Box className='progress-accordion-arrow'>
						<OKRButton className='accordion-icon' icon={<LeftArrow />} />
					</Box>
				</Box>
			</div>
			{openProgressDetail && (
				<Popper
					open={openProgressDetail}
					anchorEl={anchorEl}
					placement='bottom'
					transition
					className={`popper-okr-progress-bar`}
					modifiers={{
						preventOverflow: {
							enabled: false,
							boundariesElement: window,
						},

						flip: {
							enabled: false, // true by default
						},
					}}
					id={`kr-popper-`}
					container={anchorEl}
				>
					{({ TransitionProps }) => (
						<Fade {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handleClose}>
									<Box className='test-height'>test data</Box>
								</ClickAwayListener>
							</Paper>
						</Fade>
					)}
				</Popper>
			)}
		</Box>
	);
};
