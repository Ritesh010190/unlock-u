import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { KebabIcon } from '../../config/svg/globalSvg';
import { AddIcon } from '../../config/svg/MyGoalSvg';
import { lightBlue, orange } from '@material-ui/core/colors';
import {
	makeStyles,
	withStyles,
	Typography,
	Card,
	CardContent,
	CardActions,
	Button,
	CardHeader,
	IconButton,
	Box,
	Avatar,
} from '@material-ui/core';
import './my-node.css';
import Contributors from '../MyGoal/Contributors';
import OkrProgress from '../MyGoal/OkrProgress';
import Feedback from '../Feedback';
import { getLocalStorageItem } from '../../services/StorageService';
import { isModulePermission } from '../../config/utils';
const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

const propTypes = {
	nodeData: PropTypes.object.isRequired,
};

const useStyles = makeStyles((theme) => ({
	root: {
		//padding: theme.spacing(2),
		width: 280,
	},
	cardHeader: {
		padding: theme.spacing(0),
		textAlign: 'left',
	},
	paper: {
		padding: theme.spacing(0.75, 2), //'6px 16px',
	},
	secondaryTail: {
		backgroundColor: theme.palette.secondary.main,
	},
	avatarSize: {
		height: theme.spacing(5),
		width: theme.spacing(5),
	},
	avatarSizeIcon: {
		height: theme.spacing(4),
		width: theme.spacing(4),
	},
	addIcon: {
		marginLeft: theme.spacing(0.5),
		backgroundColor: lightBlue['100'],
	},
}));

const MyNode = ({
	nodeData,
	alignResult,
	resetFeedback,
	handleDeleteObjective,
	openAddKeyResult,
	handleChange,
	checked,
	...props
}) => {
	const classes = useStyles();
	let currentUserObjective = currentUser;
	if (!nodeData.isCurrent) {
		currentUserObjective = {
			employeeId: nodeData.employeeId,
			firstName: nodeData.firstName,
			lastName: nodeData.lastName,
		};
	}
	return (
		<div>
			<div className='okr-drawer-area'>
				<Card className={classes.root}>
					<CardHeader
						className={classes.cardHeader}
						action={
							<div className='feedback-menu'>
								<Feedback
									type='okr'
									id={nodeData.goalObjectiveId}
									objective={nodeData}
									currentUser={currentUserObjective}
									userDetail={userDetail}
									isLocked={alignResult.isLocked}
									resetFeedback={resetFeedback}
									handleDeleteObjective={handleDeleteObjective}
									openAddKeyResult={openAddKeyResult}
									alignment={true}
									{...props}
								/>
							</div>
						}
						title={!nodeData.isPrivate ? 'Organizational' : ''}
						titleTypographyProps={{ variant: 'caption', textAlign: 'left' }}
					/>
					<CardContent className={classes.cardHeader}>
						<Typography color='textSecondary' variant='body2' gutterBottom>
							{nodeData.objectiveName}{' '}
							{Boolean(nodeData.objectiveDescription) ? `: ${nodeData.objectiveDescription}` : ''}
						</Typography>
						<Box display='flex' alignItems='center' className='contributors'>
							<Contributors type='list' contributors={nodeData.contributors} />
							{isModulePermission(1, 'MyGoal', 'Assign a contributor') && !currentUser && (
								<IconButton
									size='small'
									className='add-btn2'
									onClick={(e) => openAddKeyResult(e, true, nodeData, 'assignOkr', 'okr', nodeData.goalObjectiveId)}
								>
									<AddIcon />
								</IconButton>
							)}
						</Box>
						<div className='okr-progress'>
							<OkrProgress
								type='okr'
								id={nodeData.goalObjectiveId}
								okr={nodeData}
								value={nodeData.score}
								dueDate={nodeData.dueDate}
							/>
						</div>
					</CardContent>
					<CardActions>
						<div className={'card_main' + nodeData.goalObjectiveId}>
							<Button
								variant='contained'
								className={checked ? 'btn3 btn-collapsed' : 'btn3'}
								onClick={() => handleChange(nodeData, classes)}
							>
								{`${nodeData.myGoalsDetails.length} Keys Result(s)`}
							</Button>
						</div>
					</CardActions>
				</Card>
			</div>
		</div>
	);
};

MyNode.propTypes = propTypes;

export default MyNode;
