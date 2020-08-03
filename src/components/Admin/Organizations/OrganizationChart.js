import React, { useRef, useState, Fragment } from 'react';
import JSONDigger from 'json-digger';
import { v4 as uuidv4 } from 'uuid';
import { lightBlue, orange, green } from '@material-ui/core/colors';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import { toTree } from '../../../config/utils';

import Add from '@material-ui/icons/Add';
import {
	makeStyles,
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
} from '@material-ui/core';
import AssignmentIcon from '@material-ui/icons/Assignment';

import Chart from '../../Chart/Organization';
import orgImg from './org-img.svg';
import blankImg from './blank-img.svg';
// import './edit-chart.css';

const useStyles = makeStyles((theme) => ({
	root: {
		padding: theme.spacing(1),
		width: 195,
	},
	cardHeader: {
		padding: theme.spacing(0),
		textAlign: 'center',
	},
	paper: {
		padding: theme.spacing(0.75, 2), //'6px 16px',
	},
	secondaryTail: {
		backgroundColor: theme.palette.secondary.main,
	},
	green: {
		color: '#fff',
		backgroundColor: green[500],
	},
	avatarSize: {
		height: theme.spacing(7),
		width: theme.spacing(7),
	},
	addIcon: {
		marginLeft: theme.spacing(0.5),
		backgroundColor: lightBlue['100'],
	},
}));

const OrganizationChart = (props) => {
	const { dataSource } = props;
	console.log(props);
	//const result = toTree(dataSource);
	// console.log(result);
	const orgchart = useRef();

	const [anchorEl, setAnchorEl] = React.useState(null);

	const handleClick = (event, nodeData) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const MyNode = ({ nodeData }) => {
		const classes = useStyles();

		return (
			<div>
				<Card className={classes.root} style={{ boxShadow: '0 0 5px 0px #989292' }}>
					<CardHeader
						className={classes.cardHeader}
						action={
							<Fragment>
								<IconButton
									aria-label='settings'
									aria-controls='simple-menu'
									aria-haspopup='true'
									onClick={(event) => handleClick(event, nodeData)}
								>
									<MoreVertIcon />
								</IconButton>
								<Menu id='simple-menu' anchorEl={anchorEl} keepMounted open={Boolean(anchorEl)} onClose={handleClose}>
									<MenuItem onClick={handleClose}>Edit</MenuItem>
								</Menu>
							</Fragment>
						}
						title={
							<Fragment>
								<Box display='flex' alignItems='center' justifyContent={'center'} style={{ marginLeft: '45px' }}>
									<Avatar alt={nodeData.organisationName} className={classes.avatarSize} src={nodeData.headImage} />
								</Box>
							</Fragment>
						}
					/>
					<CardContent className={classes.cardHeader}>
						<Box display='flex' alignItems='center' justifyContent={'center'}>
							<Typography variant='h6' component='h6'>
								{nodeData.organisationName}
							</Typography>
						</Box>
						<Box
							display='flex'
							flexDirection='column'
							alignItems='center'
							justifyContent={'center'}
							style={{ marginTop: '30px' }}
						>
							<Avatar src={blankImg} />
							<Typography variant='caption'>{nodeData.organisationHead}</Typography>
						</Box>
					</CardContent>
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
