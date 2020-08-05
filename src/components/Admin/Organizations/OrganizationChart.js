import React, { useRef, useState, Fragment } from 'react';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import { DeleteIcon } from '../../../config/svg/AdminSvg';

import {
	Typography,
	Card,
	CardContent,
	CardHeader,
	IconButton,
	Avatar,
	MenuItem,
	CardActions,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	MenuList,
} from '@material-ui/core';

import Chart from '../../Chart/Organization';
// import './edit-chart.css';

const OrganizationChart = (props) => {
	const { dataSource } = props;
	console.log(props);
	const orgchart = useRef();

	const [open, setOpen] = useState(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const anchorRef = useRef(null);

	const handleToggle = (event) => {
		setAnchorEl(event.currentTarget);
		setOpen((prev) => !prev);
	};

	const handleClose = (event) => {
		setAnchorEl(null);
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpen(false);
	};

	const MyNode = ({ nodeData }) => {
		return (
			<div>
				<Card className='org-node-card'>
					<div className='card-head-action'>
						<IconButton aria-label='settings' aria-controls='simple-menu' aria-haspopup='true' onClick={handleToggle}>
							<MoreVertIcon />
						</IconButton>
						<Popper
							className='global-menu-list'
							open={open}
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'right',
							}}
							anchorEl={anchorEl}
							transition
							placement='bottom-end'
						>
							{({ TransitionProps }) => (
								<Grow {...TransitionProps}>
									<ClickAwayListener onClickAway={handleClose}>
										<Paper>
											<MenuList autoFocusItem={open} id='menu-list-grow'>
												<MenuItem>Edit</MenuItem>
												<MenuItem>Add Parent</MenuItem>
												<MenuItem>Add Child</MenuItem>
												<MenuItem>Add User(s)</MenuItem>
											</MenuList>
										</Paper>
									</ClickAwayListener>
								</Grow>
							)}
						</Popper>
					</div>
					<CardHeader
						avatar={<Avatar alt={nodeData.organisationName} className='' src={nodeData.orgLogo} />}
						title={<Typography variant='h4'>{nodeData.organisationName}</Typography>}
					/>
					<CardContent>
						<Avatar alt={nodeData.organisationHead} src={nodeData.headImage ? nodeData.headImage : null} />
						<Typography>{nodeData.organisationHead}</Typography>
						<Typography variant='body2'>{'Leader'}</Typography>
						<Typography className='org-people-count'>{nodeData.employeeCount}</Typography>
					</CardContent>
					<CardActions>
						<IconButton aria-label='delete'>
							<DeleteIcon />
						</IconButton>
					</CardActions>
				</Card>
			</div>
		);
	};

	return (
		<div className='edit-chart-wrapper'>
			<Chart
				ref={orgchart}
				datasource={dataSource}
				multipleSelect={false}
				NodeTemplate={MyNode}
				isChildrenCollapsed={true}
				pan={true}
				zoom={true}
			/>
		</div>
	);
};

export default OrganizationChart;
