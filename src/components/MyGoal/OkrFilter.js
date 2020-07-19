import React, { Fragment, useState, useRef } from 'react';
import {
	Popper,
	Grow,
	Typography,
	List,
	ListItem,
	Checkbox,
	Paper,
	ClickAwayListener,
	FormControlLabel,
	Button,
} from '@material-ui/core';
import { FilterIcon, CancelIcon } from '../../config/svg/MyGoalSvg';

export default function OkrFilter() {
	const [openFilter, setOpenFilter] = useState(false);
	const [anchorEl, setAnchorEl] = React.useState(null);
	const anchorRef = useRef(null);

	const handleToggleFilter = (event) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event) => {
		setAnchorEl(null);
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpenFilter(false);
	};
	return (
		<Fragment>
			<Button onClick={handleToggleFilter} className='filter-btn' color='primary'>
				<FilterIcon />
			</Button>
			<div className="filter-chip">
				<List>
					<ListItem>
						<Typography>Organizational</Typography>
						<Button className='cancel-btn'>
							<CancelIcon />
						</Button>
					</ListItem>
					<ListItem>
						<Typography>In Progress</Typography>
						<Button className='cancel-btn'>
							<CancelIcon />
						</Button>
					</ListItem>
					<ListItem className="clear-all">
						<Typography>Clear All</Typography>
					</ListItem>
				</List>
			</div>
			<Popper
				className='okr-filter'
				open={openFilter}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
				anchorEl={anchorEl}
				transition
				placement='bottom-start'
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>
								<Fragment>
									<div className='okr-type-filter'>
										<Typography variant='body2'>By Type:</Typography>
										<List>
											<ListItem>
												<FormControlLabel
													control={<Checkbox id='organizational' color='primary' />}
													label='Organizational'
												/>
											</ListItem>
											<ListItem>
												<FormControlLabel control={<Checkbox id='private' color='primary' />} label='Private' />
											</ListItem>
										</List>
									</div>
									<div className='okr-progress-filter'>
										<Typography variant='body2'>By Progress:</Typography>
										<List>
											<ListItem className="not-started">
												<FormControlLabel control={<Checkbox id='not-started' color='primary' />} label='Not Started' />
											</ListItem>
											<ListItem className="at-risk">
												<FormControlLabel control={<Checkbox id='at-risk' color='primary' />} label='At Risk' />
											</ListItem>
											<ListItem className="in-progress">
												<FormControlLabel control={<Checkbox id='in-progress' color='primary' />} label='In Progress' />
											</ListItem>
											<ListItem className="completed">
												<FormControlLabel control={<Checkbox id='completed' color='primary' />} label='Completed' />
											</ListItem>
										</List>
									</div>
								</Fragment>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
}
