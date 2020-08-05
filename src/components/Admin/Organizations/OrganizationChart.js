import React, { useRef, useState, Fragment } from 'react';
import JSONDigger from 'json-digger';
import { v4 as uuidv4 } from 'uuid';
import { lightBlue, orange, green } from '@material-ui/core/colors';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import { toTree } from '../../../config/utils';
import { DeleteIcon } from '../../../config/svg/AdminSvg';

import Add from '@material-ui/icons/Add';
import {
	Typography,
	Card,
	CardContent,
	Button,
	CardHeader,
	IconButton,
	Box,
	Avatar,
	MenuItem,
	Menu,
	CardActions,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	MenuList
} from '@material-ui/core';
import AssignmentIcon from '@material-ui/icons/Assignment';

import Chart from '../../Chart/Organization';
import orgImg from './org-img.svg';
import blankImg from './blank-img.svg';
// import './edit-chart.css';

const OrganizationChart = (props) => {
	const { dataSource } = props;
	console.log(props);
	//const result = toTree(dataSource);
	// console.log(result);
	const orgchart = useRef();

	// const [anchorEl, setAnchorEl] = React.useState(null);

	// const handleClick = (event, nodeData) => {
	// 	event.preventDefault();
	// 	event.stopPropagation();
	// 	setAnchorEl(event.currentTarget);
	// };

	// const handleClose = () => {
	// 	setAnchorEl(null);
	// };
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
				<Card className="org-node-card">
					<div className="card-head-action">
						<IconButton
							aria-label='settings'
							aria-controls='simple-menu'
							aria-haspopup='true'
							onClick={handleToggle}
						>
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
						avatar={
							<Avatar alt={nodeData.organisationName} className="" src={nodeData.headImage} />
						}
						title={
							<Typography variant="h4">{nodeData.organisationName}</Typography>
						}
					/>
					<CardContent>
						<Avatar src={blankImg} />
						<Typography>{nodeData.organisationHead}</Typography>
						<Typography variant="body2">{'Leader'}</Typography>
						<Typography className="org-people-count">000</Typography>
					</CardContent>
					<CardActions>
						<IconButton aria-label="delete">
							<DeleteIcon />
						</IconButton>
					</CardActions>
				</Card>
			</div >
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
