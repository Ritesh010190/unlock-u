import React from 'react';
import { Typography, Card, CardContent, CardHeader, Box, Tooltip, IconButton, Popper } from '@material-ui/core';
import { SteppedLineTo } from 'react-lineto';
import { KebabIcon } from '../../config/svg/globalSvg';
import Contributors from '../MyGoal/Contributors';
import OkrProgress from '../MyGoal/OkrProgress';
import { getLocalStorageItem } from '../../services/StorageService';
import Feedback from '../Feedback';
import { Styles, MaxLength } from '../../config/constant';
import { isModulePermission, getMonthDate } from '../../config/utils';
import { AddIcon } from '../../config/svg/MyGoalSvg';

export default function KeyCards({
	nodeData,
	alignResult,
	handleDeleteObjective,
	openAddKeyResult,
	resetFeedback,
	anchorKeyEl,
	...props
}) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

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
			<Popper
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'center',
				}}
				anchorEl={anchorKeyEl}
				transition
				placement='bottom-end'
				open={true}
				style={{ display: 'flex', width: '290px' }}
			>
				{nodeData.myGoalsDetails &&
					nodeData.myGoalsDetails.map((keys) => (
						<div style={{ padding: '10px' }} className={'child_card' + keys.goalKeyId}>
							<Card className='alignment-node-card'>
								<CardHeader
									action={
										<div className='feedback-menu'>
											<Feedback
												type='kr'
												id={keys.goalKeyId}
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
									<div className='alignment-okr-obj'>
										<Box style={Styles.twoLine}>
											<Tooltip title={keys.keyDescription.length > MaxLength ? keys.keyDescription : ''} arrow>
												<Typography>{keys.keyDescription}</Typography>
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
													onClick={(e) =>
														openAddKeyResult(e, true, nodeData, 'assignkr', 'kr', nodeData.goalObjectiveId)
													}
												>
													<AddIcon />
												</IconButton>
											)}
										</div>
										<div className='cycle-info'>
											<Typography>{getMonthDate(keys.dueDate)}</Typography>
											<Typography className='cycle-text'>{`Cycle: ${nodeData.dueCycle}`}</Typography>
										</div>
									</div>
									<div className='okr-progress'>
										<OkrProgress
											type='kr'
											id={keys.goalKeyId}
											okr={nodeData}
											value={keys.score}
											dueDate={keys.dueDate}
										/>
									</div>
								</CardContent>
							</Card>
						</div>
					))}
			</Popper>
		</div>
	);
}
