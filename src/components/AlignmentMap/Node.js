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
const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

const propTypes = {
	nodeData: PropTypes.object.isRequired,
};

const useStyles = makeStyles((theme) => ({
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
}) => {
	const classes = useStyles();

	return (
		<Card className="people-node-card">
			<CardHeader
				action={
					<div className='feedback-menu'>
						<Feedback
							type='okr'
							id={nodeData.goalObjectiveId}
							objective={nodeData}
							currentUser={currentUser}
							userDetail={userDetail}
							isLocked={alignResult.isLocked}
							resetFeedback={resetFeedback}
							handleDeleteObjective={handleDeleteObjective}
							openAddKeyResult={openAddKeyResult}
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
					<IconButton size='small' className={classes.addIcon}>
						<AddIcon />
					</IconButton>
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
	);
};

MyNode.propTypes = propTypes;

export default MyNode;
