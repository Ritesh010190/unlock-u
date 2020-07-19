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
import { FilterIcon } from '../../config/svg/MyGoalSvg';

export default function OkrFilter(props) {
	const [openFilter, setOpenFilter] = useState(false);
	const [anchorEl, setAnchorEl] = React.useState(null);
	const anchorRef = useRef(null);

	const handleToggleFilter = (event) => {
		// e.preventDefault();
		// e.stopPropagation();
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleClose = (event) => {
		// event.preventDefault();
		// event.stopPropagation();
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
			<Popper
				className='okr-filter'
				open={openFilter}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
				anchorEl={anchorEl}
				transition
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
													control={<Checkbox id='organizational' color='primary' onClick={(e) => props.filterList(e, 'Oraganizational', {"id": 1, "objectiveName": "Oraganizational"})}/>}
													label='Organizational'
												/>
											</ListItem>
											<ListItem>
												<FormControlLabel 
													control={<Checkbox id='private' color='primary' onClick={(e) => props.filterList(e, 'isPrivate', {"id": 2, "objectiveName": "Private"})}/>} 
													label='Private' 
												/>
											</ListItem>       
										</List>
									</div>
									<div className='okr-progress-filter'>
										<Typography variant='body2'>By Progress:</Typography>
										<List>
											<ListItem>
												<FormControlLabel control={<Checkbox id='1' onClick={(e) => props.filterList(e, 'score', {"id": 1, "statusName": "Not Started", "description": "Not Started", "minPercentage": 0, "maxPercentage": 0})} color='primary' />} label='Not Started' />
											</ListItem>
											<ListItem>
												<FormControlLabel control={<Checkbox id='2' onClick={(e) => props.filterList(e, 'score', {"id": 2, "statusName": "In Progress", "description": "In Progress", "minPercentage": 20, "maxPercentage": 30})} color='primary'  />} label='At Risk' />
											</ListItem>
											<ListItem>
												<FormControlLabel control={<Checkbox id='3' onClick={(e) => props.filterList(e, 'score', {"id": 3, "statusName": "At Risk", "description": "At Risk", "minPercentage": 40, "maxPercentage": 90})} color='primary' />} label='In Progress' />
											</ListItem>
											<ListItem>
												<FormControlLabel control={<Checkbox id='4' onClick={(e) => props.filterList(e, 'score', {"id": 4, "statusName": "Completed", "description": "Completed", "minPercentage": 20, "maxPercentage": 30})} color='primary' />} label='Completed' />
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
