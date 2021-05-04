import React, { Fragment } from 'react';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { Typography, Card, CardContent, CardActions, Button, CardHeader, Icon, Box, Tooltip } from '@material-ui/core';
import Contributors from '../MyGoal/Contributors';
import OkrProgress from '../MyGoal/OkrProgress';
import Feedback from '../Feedback';
import { getLocalStorageItem } from '../../services/StorageService';
import { isModulePermission, getMonthDate } from '../../config/utils';
import { Styles } from '../../config/constant';
import { useTranslation } from 'react-i18next';

const MyNode = ({
	nodeData,
	alignResult,
	handleDeleteObjective,
	openAddKeyResult,
	handleChange,
	checked,
	updateObjectiveSlider,
	zoomFit,
	setTransitionDuration,
	...props
}) => {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;
	let currentUserObjective = currentUser;
	const { type } = nodeData;
	let okr;
	const { t } = useTranslation();

	if (type === 'kr') {
		okr = nodeData.parent;
	}

	const handleKeyResultChange = (e, obj) => {
		handleChange(e, obj, zoomFit);
		setTimeout(() => zoomFit(0.65, 500, 100, obj, 1), 550);
	};

	if (!nodeData.rootNode && type !== 'kr') {
		currentUserObjective = {
			employeeId: nodeData.employeeId,
			firstName: nodeData.firstName,
			lastName: nodeData.lastName,
		};
	} else if (type === 'kr' && okr && !okr.rootNode) {
		currentUserObjective = {
			employeeId: okr.employeeId,
			firstName: okr.firstName,
			lastName: okr.lastName,
		};
	}
	return (
		<div
			className={
				nodeData.locateMe
					? 'edit-chart-wrapper align-chart-container locate-me'
					: 'edit-chart-wrapper align-chart-container'
			}
		>
			{nodeData.name !== 'parent' ? (
				<div
					className={
						nodeData._children && nodeData._children.length > 0 && nodeData._collapsed
							? nodeData.highlight
								? 'child-card oc-node highlight-node-default'
								: 'child-card oc-node'
							: nodeData.highlight
							? 'oc-node highlight-node-default'
							: 'oc-node'
					}
				>
					<Card
						className={
							type === 'kr' ? 'custom-node-card kr-list alignment-node-card' : 'custom-node-card alignment-node-card'
						}
					>
						<CardHeader
							action={
								<div className='feedback-menu'>
									<Feedback
										type={type}
										objId={type === 'kr' ? nodeData.goalKeyId : nodeData.goalObjectiveId}
										objective={type === 'kr' ? okr : nodeData}
										currentUser={currentUserObjective}
										userDetail={userDetail}
										isLocked={alignResult && alignResult.isLocked}
										handleDeleteObjective={handleDeleteObjective}
										openAddKeyResult={openAddKeyResult}
										alignment={true}
										isAnyFeedback={nodeData.isAnyFeedback}
										setTransitionDuration={setTransitionDuration}
										{...props}
									/>
								</div>
							}
							titleTypographyProps={{ variant: 'caption', textalign: 'left' }}
						/>
						<CardContent>
							<div className='alignment-okr-obj'>
								<Box style={Styles.twoLine}>
									{type === 'okr' ? (
										<Tooltip
											title={nodeData.objectiveName && nodeData.objectiveName.length > 50 ? nodeData.objectiveName : ''}
											arrow
										>
											<Typography>{nodeData.objectiveName}</Typography>
										</Tooltip>
									) : (
										<Tooltip
											title={
												nodeData.keyDescription && nodeData.keyDescription.length > 50 ? nodeData.keyDescription : ''
											}
											arrow
										>
											<Typography>{nodeData.keyDescription}</Typography>
										</Tooltip>
									)}
								</Box>
							</div>
							<div>
								<div className='alignment-details'>
									{nodeData && (
										<Fragment>
											{type === 'okr' ? (
												<div className='contributors'>
													<Contributors
														key={'contributor_okr'}
														type='list'
														contributors={nodeData.contributors}
														okr={nodeData}
														hideList={true}
													/>
												</div>
											) : (
												nodeData.contributors &&
												nodeData.contributors.length > 0 && (
													<div className='contributors'>
														<Contributors
															key={'contributor_kr'}
															type='key'
															contributors={nodeData.contributors}
															okr={okr}
															hideList={true}
														/>
													</div>
												)
											)}

											{isModulePermission(1, 'MyGoal', 'Assign a contributor') &&
												alignResult &&
												!alignResult.isLocked &&
												!nodeData.isPrivate &&
												!currentUserObjective &&
												(type === 'okr' ? (
													<Fragment>
														<Icon
															key={'add_btn2_contributor'}
															size='small'
															className='add-btn2 node-bottom-arrow'
															onClick={(e) =>
																openAddKeyResult(e, true, nodeData, 'assignOkr', 'okr', nodeData.goalObjectiveId)
															}
														>
															<AddIconSvg />
														</Icon>
													</Fragment>
												) : (
													Boolean(!okr.isPrivate) &&
													alignResult &&
													!alignResult.isLocked && (
														<Fragment>
															<Icon
																size='small'
																className='add-btn2 node-bottom-arrow'
																onClick={(e) => openAddKeyResult(e, true, okr, 'assignKr', 'kr', nodeData.goalKeyId)}
															>
																<AddIconSvg />
															</Icon>
														</Fragment>
													)
												))}
										</Fragment>
									)}
									<div className='cycle-info'>
										<Typography className='cycle-date'>{getMonthDate(nodeData.dueDate)}</Typography>
										<Typography className='cycle-text'>
											{nodeData.dueCycle ? `Cycle: ${nodeData.dueCycle}` : ''}
										</Typography>
									</div>
								</div>

								<div className='okr-progress'>
									{type === 'okr' ? (
										<OkrProgress
											key={'pr_okr'}
											type={type}
											id={nodeData.goalObjectiveId}
											okr={nodeData}
											value={nodeData.score}
											dueDate={nodeData.dueDate}
											updateObjectiveSlider={updateObjectiveSlider}
											listOkrStatusResult={props.listOkrStatusResult}
											currentUser={currentUserObjective}
											isAlignment={true}
											{...props}
										/>
									) : (
										type === 'kr' && (
											<OkrProgress
												key={'pr_kr'}
												type={'okr'}
												id={nodeData.goalKeyId}
												goalKeyId={nodeData.goalKeyId}
												okr={okr}
												value={nodeData.score}
												dueDate={nodeData.dueDate}
												updateObjectiveSlider={updateObjectiveSlider}
												listOkrStatusResult={props.listOkrStatusResult}
												currentUser={currentUserObjective}
												isScoreLocked={alignResult && alignResult.isScoreLocked}
												isAlignment={true}
												{...props}
											/>
										)
									)}
								</div>
								{type !== 'kr' && (
									<CardActions className='rightarrow'>
										<div className={'card_main' + nodeData.goalObjectiveId}>
											<Button
												variant='contained'
												className={nodeData.showKr ? 'btn3 btn-collapsed' : 'btn3'}
												onClick={(e) => handleKeyResultChange(e, nodeData)}
											>
												<RightArrowIcon />
												{`${nodeData.myGoalsDetails && nodeData.myGoalsDetails.length} ${t('keyResults')}`}
											</Button>
										</div>
									</CardActions>
								)}
							</div>
						</CardContent>
					</Card>
				</div>
			) : (
				'parent'
			)}
		</div>
	);
};

export default MyNode;
