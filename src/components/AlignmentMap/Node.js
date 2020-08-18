import React from 'react';
import PropTypes from 'prop-types';
import { RightToggleArrow } from '../../config/svg/globalSvg';
import { AddIcon } from '../../config/svg/MyGoalSvg';
import { lightBlue } from '@material-ui/core/colors';
import {
	makeStyles,
	Typography,
	Card,
	CardContent,
	CardActions,
	Button,
	CardHeader,
	IconButton,
	Box,
	Tooltip,
} from '@material-ui/core';
import Contributors from '../MyGoal/Contributors';
import OkrProgress from '../MyGoal/OkrProgress';
import Feedback from '../Feedback';
import { getLocalStorageItem } from '../../services/StorageService';
import { isModulePermission, getMonthDate } from '../../config/utils';
import { Styles, MaxLength } from '../../config/constant';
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

	/** () => handleChange(nodeData, classes)**/

	return (
		<Card className='alignment-node-card'>
			<CardHeader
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
				titleTypographyProps={{ variant: 'caption', textalign: 'left' }}
			/>
			<CardContent>
				{/** 
					<Typography variant='body2'>{nodeData.objectiveName} </Typography>
					Boolean(nodeData.objectiveDescription) ? `: ${nodeData.objectiveDescription}` : ''
				**/}

				<div className='alignment-okr-obj'>
					<Box style={Styles.twoLine}>
						<Tooltip title={nodeData.objectiveName.length > MaxLength ? nodeData.objectiveName : ''} arrow>
							<Typography>{nodeData.objectiveName}</Typography>
						</Tooltip>
					</Box>
				</div>
				<div className='alignment-details'>
					<div className='contributors'>
						<Contributors type='list' contributors={nodeData.contributors} okr={nodeData} />
						{isModulePermission(1, 'MyGoal', 'Assign a contributor') && !currentUserObjective && (
							<IconButton
								size='small'
								className='add-btn2'
								onClick={(e) => openAddKeyResult(e, true, nodeData, 'assignOkr', 'okr', nodeData.goalObjectiveId)}
							>
								<AddIcon />
							</IconButton>
						)}
					</div>
					<div className='cycle-info'>
						<Typography>{getMonthDate(nodeData.dueDate)}</Typography>
						<Typography className='cycle-text'>{`Cycle: ${nodeData.dueCycle}`}</Typography>
					</div>
				</div>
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
						onClick={(e) => handleChange(e, nodeData)}
					>
						{`${nodeData.myGoalsDetails.length} Keys Result(s)`}
						<RightToggleArrow />
					</Button>
				</div>
			</CardActions>
		</Card>
	);
};

MyNode.propTypes = propTypes;

export default MyNode;
