import React, { Fragment, useRef, useState } from 'react';
import { Box, ClickAwayListener, Grow, Paper, Popper, Slider, Typography } from '@material-ui/core';
import './style.scss';
import { getTime } from '../../../../config/utils';

export const OkrProgressBar: React.FC<any> = (props) => {
	const { okr, type, t } = props;
	const anchorRef = useRef<any>(null);
	const [openProgressDetail, setOpenProgressDetail] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenProgressDetail(anchorEl ? false : true);
	};
	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenProgressDetail(false);
	};
	return (
		<Fragment>
			<Box className='okr-progress' onClick={handleToggle}>
				<Typography>{okr.score}%</Typography>
				<Slider
					value={okr.score}
					valueLabelDisplay='off'
					//aria-label={t('MyGoalProgressSlider')}
					marks={false}
					step={10}
					disabled
					// style={{ color }}
				/>
				{okr.goalProgressTime && !props.isAlignment && (
					<Typography variant='body2'>
						Updated: {type === 'okr' ? getTime(okr.goalProgressTime) : getTime(okr.krProgressTime)}
					</Typography>
				)}
			</Box>

			<Popper
				className='popper-menu-list'
				open={openProgressDetail}
				anchorEl={anchorEl}
				placement='bottom-end'
				transition
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>{/* We will show this section on click */}</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
