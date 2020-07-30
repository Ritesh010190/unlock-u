import React, { useRef, useState, Fragment } from 'react';
import JSONDigger from 'json-digger';
import { v4 as uuidv4 } from 'uuid';
import { lightBlue, orange, green } from '@material-ui/core/colors';
import MoreVertIcon from '@material-ui/icons/MoreVert';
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
	const orgchart = useRef();
	const datasource = [
		{
			id: 'n1',
			name: 'IP',
			title: 'InfoPro Learning',
			children: [
				{ id: 'n2', name: 'DP', title: 'Department One' },
				{
					id: 'n3',
					name: 'D',
					title: 'Department Two',
					children: [
						{ id: 'n4', name: 'T', title: 'Team One' },
						{
							id: 'n5',
							name: 'T',
							title: 'Team Two',
						},
					],
				},
				{
					id: 'n10',
					name: 'D',
					title: 'Department Three',
					children: [],
				},
			],
		},
		{
			id: 'n11',
			name: 'IP',
			title: 'Compunnel Digital',
			children: [
				{ id: 'n21', name: 'DP', title: 'Department One' },
				{
					id: 'n31',
					name: 'D',
					title: 'Department Two',
					children: [
						{ id: 'n41', name: 'T', title: 'Team One' },
						{
							id: 'n51',
							name: 'T',
							title: 'Team Two',
						},
					],
				},
				{
					id: 'n101',
					name: 'D',
					title: 'Department Three',
					children: [],
				},
			],
		},
	];
	const [ds, setDS] = useState(datasource);
	const dsDigger = new JSONDigger(ds, 'id', 'children');

	const [selectedNodes, setSelectedNodes] = useState(new Set());
	const [newNodes, setNewNodes] = useState([{ name: 'New Node', title: 'New Node' }]);
	const [isEditMode, setIsEditMode] = useState(true);
	const [isMultipleSelect, setIsMultipleSelect] = useState(false);

	const readSelectedNode = (nodeData) => {
		if (isMultipleSelect) {
			setSelectedNodes((prev) => new Set(prev.add(nodeData)));
		} else {
			setSelectedNodes(new Set([nodeData]));
		}
	};

	const clearSelectedNode = () => {
		setSelectedNodes(new Set());
	};

	const onNameChange = (e, index) => {
		newNodes[index].name = e.target.value;
		setNewNodes([...newNodes]);
	};

	const onTitleChange = (e, index) => {
		newNodes[index].title = e.target.value;
		setNewNodes([...newNodes]);
	};

	const addNewNode = () => {
		setNewNodes((prevNewNodes) => [...prevNewNodes, { name: 'New Node', title: 'New Node' }]);
	};

	const removeNewNode = (index) => {
		setNewNodes((prevNewNodes) => {
			prevNewNodes.splice(index, 1);
			return [...prevNewNodes];
		});
	};

	const getNewNodes = () => {
		const nodes = [];
		for (const node of newNodes) {
			nodes.push({ ...node, id: uuidv4() });
		}
		return nodes;
	};

	const addChildNodes = async () => {
		await dsDigger.addChildren([...selectedNodes][0].id, getNewNodes());
		setDS({ ...dsDigger.ds });
		handleClose();
	};

	const addSiblingNodes = async () => {
		await dsDigger.addSiblings([...selectedNodes][0].id, getNewNodes());
		setDS({ ...dsDigger.ds });
		handleClose();
	};

	const addRootNode = () => {
		dsDigger.addRoot(getNewNodes()[0]);
		setDS({ ...dsDigger.ds });
		handleClose();
	};

	const remove = async () => {
		await dsDigger.removeNodes([...selectedNodes].map((node) => node.id));
		setDS({ ...dsDigger.ds });
		setSelectedNodes(new Set());
		handleClose();
	};

	const onMultipleSelectChange = (e) => {
		setIsMultipleSelect(e.target.checked);
	};

	const onModeChange = (e) => {
		setIsEditMode(e.target.checked);
		if (e.target.checked) {
			orgchart.current.expandAllNodes();
		}
	};

	const [anchorEl, setAnchorEl] = React.useState(null);

	const handleClick = (event, nodeData) => {
		event.preventDefault();
		event.stopPropagation();
		setSelectedNodes(new Set([nodeData]));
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
									<MenuItem onClick={addChildNodes}>Add Child</MenuItem>
									<MenuItem onClick={addSiblingNodes}>Add Sibling</MenuItem>
									<MenuItem onClick={addRootNode}>Add Parent</MenuItem>
									<MenuItem onClick={remove}>Remove</MenuItem>
								</Menu>
							</Fragment>
						}
						title={
							<Fragment>
								<Box display='flex' alignItems='center' justifyContent={'center'} style={{ marginLeft: '45px' }}>
									{(nodeData.id === 'n1' || nodeData.id === 'n11') && (
										<img alt='' className={classes.avatarSize} src={orgImg} />
									)}
								</Box>
							</Fragment>
						}
					/>
					<CardContent className={classes.cardHeader}>
						<Box display='flex' alignItems='center' justifyContent={'center'}>
							<Typography variant='h6' component='h6'>
								{nodeData.title}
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
							<Typography variant='caption'>Leader not assigned</Typography>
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
				datasource={datasource}
				multipleSelect={false}
				onClickNode={readSelectedNode}
				onClickChart={clearSelectedNode}
				NodeTemplate={MyNode}
				isChildrenCollapsed={true}
				pan={true}
				zoom={true}
			/>
		</div>
	);
};

export default OrganizationChart;
