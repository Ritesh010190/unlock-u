import React, { useState, useEffect } from 'react';
import {
	Avatar,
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

export const OKRListProgressBar: React.FC<any> = (props) => {
	const [openProgressDetail, setOpenProgressDetail] = useState(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const containerRef = React.useRef(null);
	const handleToggle = (e: any) => {
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenProgressDetail((previousOpen) => !previousOpen);
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenProgressDetail(false);
	};
	return (
		<Box className='okr-list-progressbar'>
			<div className='okr-list-progressbar-inner' onClick={handleToggle} ref={containerRef}>
				<Box className='okr-list-progress-head'>
					<Box className='contributor-avatar-section'>
						<Avatar>SG</Avatar>
					</Box>
					<Box className='progress-bar-section'>
						<Box className='progress-slider'>
							<Slider
								aria-label={'MyGoalProgressSlider'}
								//style={{ color }}
								value={0}
								valueLabelDisplay='off'
								marks={false}
								step={10}
							/>
							<Box className='progress-timestamp-info'>
								<Typography variant='h2'>
									0<sup>%</sup>
								</Typography>
							</Box>
						</Box>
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
						<Collapse  {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handleClose}>
									<Box className='test-height'>test data</Box>
								</ClickAwayListener>
							</Paper>
						</Collapse>
					)}
				</Popper>
			)}
		</Box>
	);
};
