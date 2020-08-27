import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import { RightToggleArrow } from '../../config/svg/GlobalSvg';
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
	updateObjectiveSlider,
	...props
}) => {
	let currentUserObjective = currentUser;
	if (!nodeData.isCurrent) {
		currentUserObjective = {
			employeeId: nodeData.employeeId,
			firstName: nodeData.firstName,
			lastName: nodeData.lastName,
		};
	}

	const { type } = nodeData;
	//console.log(type, '------------>', nodeData);
	/** () => handleChange(nodeData, classes)**/
	// console.log('nodeData', nodeData);
	return (
		<Card className='alignment-node-card'>
			<CardHeader
				action={
					<div className='feedback-menu'>
						<Feedback
							type={type}
							id={type === 'kr' ? nodeData.goalKeyId : nodeData.goalObjectiveId}
							objective={type === 'kr' ? nodeData.okr : nodeData}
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
				title={!nodeData.isPrivate && type === 'okr' ? 'Organizational' : ''}
				titleTypographyProps={{ variant: 'caption', textalign: 'left' }}
			/>
			<CardContent>
				{/** 
					<Typography variant='body2'>{nodeData.objectiveName} </Typography>
					Boolean(nodeData.objectiveDescription) ? `: ${nodeData.objectiveDescription}` : ''
				**/}

				<div className='alignment-okr-obj'>
					<Box style={Styles.twoLine}>
						{type === 'okr' ? (
							<Tooltip title={nodeData.objectiveName.length > 50 ? nodeData.objectiveName : ''} arrow>
								<Typography>{nodeData.objectiveName}</Typography>
							</Tooltip>
						) : (
							<Tooltip title={nodeData.keyDescription.length > 50 ? nodeData.keyDescription : ''} arrow>
								<Typography>{nodeData.keyDescription}</Typography>
							</Tooltip>
						)}
					</Box>
				</div>
				<div className='alignment-details'>
					{nodeData.contributors && nodeData.contributors.length > 0 && (
						<div className='contributors'>
							{type === 'okr' ? (
								<Contributors type='list' contributors={nodeData.contributors} okr={nodeData} />
							) : (
								<Contributors type='key' contributors={nodeData.contributors} okr={nodeData.okr} />
							)}

							{isModulePermission(1, 'MyGoal', 'Assign a contributor') &&
								!currentUserObjective &&
								(type === 'okr' ? (
									<Fragment>
										<IconButton
											size='small'
											className='add-btn2'
											onClick={(e) => openAddKeyResult(e, true, nodeData, 'assignOkr', 'okr', nodeData.goalObjectiveId)}
										>
											<AddIcon />
										</IconButton>
									</Fragment>
								) : (
									<Fragment>
										<IconButton
											size='small'
											className='add-btn2'
											onClick={(e) =>
												openAddKeyResult(e, true, nodeData.okr, 'assignkr', 'kr', nodeData.goalObjectiveId)
											}
										>
											<AddIcon />
										</IconButton>
									</Fragment>
								))}
						</div>
					)}
					<div className='cycle-info'>
						<Typography>{getMonthDate(nodeData.dueDate)}</Typography>
						<Typography className='cycle-text'>{nodeData.dueCycle ? `Cycle: ${nodeData.dueCycle}` : ''}</Typography>
					</div>
				</div>

				<div className='okr-progress'>
					{type === 'okr' ? (
						<OkrProgress
							type={type}
							id={nodeData.goalObjectiveId}
							okr={nodeData}
							value={nodeData.score}
							dueDate={nodeData.dueDate}
							updateObjectiveSlider={updateObjectiveSlider}
							listOkrStatusResult={props.listOkrStatusResult}
							currentUser={currentUserObjective}
							{...props}
						/>
					) : (
						<OkrProgress
							type={type}
							id={nodeData.goalKeyId}
							goalKeyId={nodeData.goalKeyId}
							okr={nodeData.okr}
							value={nodeData.score}
							dueDate={nodeData.dueDate}
							updateObjectiveSlider={updateObjectiveSlider}
							listOkrStatusResult={props.listOkrStatusResult}
							currentUser={currentUserObjective}
							{...props}
						/>
					)}
				</div>
			</CardContent>
			{type !== 'kr' && (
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
			)}
		</Card>
	);
};

MyNode.propTypes = propTypes;

export default MyNode;
