import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	FormLabel,
	Switch,
	Typography,
	TextField,
	Grid,
	Button,
	Collapse,
	ButtonGroup,
	ListItemAvatar,
	ListItemText,
	Avatar,
} from '@material-ui/core';
import moment from 'moment';
import DatePicker from '../../Common/DatePicker';
import { AddIconSvg, DashIcon, IndividualIcon, TeamIcon } from '../../../config/svg/CommonSvg';
import { Enums } from '../../../config/enums';
import { formatDate, getUserDetails, getUserName } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { getLocalStorageItem } from '../../../services/StorageService';
// import { OKRTextEditor } from '../../Common/OKRTextEditor';
import { OKRCKEditor } from '../../Common/OKRCKEditor';
import TeamsOkr from '../../../components/V2/Goals/TeamsOkr';
import { LinkOwnerPopover } from './LinkOwnerPopover';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';
import { SearchOwnerPopover } from './SearchOwnerPopover';
export const GoalAttributeDetail: React.FC<any> = (props) => {
	const {
		t,
		okrMasterData,
		durationCycleDetail,
		currentCycleEndDate,
		objectiveDetail,
		goalAttrDateError,
		setIsSaveDisabled,
		goalsAttribute,
		setGoalsAttribute,
		goalDetail,
		updateGoalDueDate,
		updateGoalStartDate,
	} = props;
	const { goalTypes } = Boolean(okrMasterData) && okrMasterData;
	const isPrivate = getLocalStorageItem('isPrivate');
	const [objDesc, setObjDesc] = useState<boolean>(false);
	const [showTeamsOkr, setShowTeamsOkr] = useState<boolean>(false);
	const [currentGoalId, setCurrentGoalId] = useState<number>(2);
	const [teamDetails, setTeamDetails] = useState<any>(null);
	const [selectedTeams, setSelectedTeams] = React.useState<any>([]);
	const [selectedValues, setSelectedValues] = React.useState<string[]>([]);
	const [treeNodesData, setTreeNodesData] = React.useState<any[] | null>(null);
	const [completeOrgData, setCompleteOrgData] = React.useState<any>([]);
	const loggedInUserDetail = getUserDetails();
	const [showChips, setShowChips] = useState<boolean>(false);
	const [teamsLoading, setTeamsLoading] = useState<boolean>(true);
	const [apiCalled, setApiCalled] = useState<boolean>(false);
	const [dataUpdated, setDataUpdated] = useState<boolean>(false);
	const [totalCount, setTotalCount] = useState<number>(0);
	const [linkOwnerLoading, setlinkOwnerLoading] = useState<boolean>(false);
	const [linkOwnerOpen, setLinkOwnerOpen] = useState<boolean>(false);
	const [linkObjectiveData, setLinkObjectiveData] = useState<any[]>([]);
	const [showTeamsUsersOnly, setshowTeamsUsersOnly] = useState<boolean>(false);

	useEffect(() => {
		if (goalDetail.okr && goalDetail.okr.goalObjectiveId != 0 && goalDetail.okr.teamId != 0) {
			setSelectedTeams([{ id: goalDetail.okr.teamId, fullname: goalDetail.okr.teamName }]);
			setShowChips(true);
		}
	}, [goalDetail]);

	useEffect(() => {
		selectedTeams && setGoalsAttribute({ ...goalsAttribute, teamOkrRequests: selectedTeams });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedTeams]);

	useEffect(() => {
		if (objectiveDetail.teamOkrRequests?.length > 0) {
			goalsAttribute.goalTypeId = 1;
		}
		if (objectiveDetail.owner && !goalsAttribute.owner) {
			goalsAttribute.owner = objectiveDetail.owner;
			goalsAttribute.ownerDesignation = objectiveDetail.ownerDesignation;
			goalsAttribute.ownerEmailId = objectiveDetail.ownerEmailId;
			goalsAttribute.ownerFirstName = objectiveDetail.ownerFirstName;
			goalsAttribute.ownerLastName = objectiveDetail.ownerLastName;
			goalsAttribute.ownerImagePath = objectiveDetail.ownerImagePath;
			goalsAttribute.ownerEmployeeCode = objectiveDetail.ownerEmployeeCode;
		}
		if (goalsAttribute && goalsAttribute.goalTypeId) {
			setCurrentGoalId(goalsAttribute.goalTypeId);
			if (goalsAttribute.goalTypeId === 1) {
				if (!apiCalled) {
					if (!dataUpdated && objectiveDetail.teamOkrRequests.length > 0) {
						let selected: any = [];
						objectiveDetail.teamOkrRequests.forEach((element: any) => {
							selected.push(element);
						});
						setSelectedTeams(selected);
						if (selected.length > 0) {
							setShowChips(true);
						}
					}
					getUserTeams();
				}
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [goalsAttribute]);

	useEffect(() => {
		objectiveDetail.objectiveName &&
			setGoalsAttribute({
				...goalsAttribute,
				isPrivate: objectiveDetail.isPrivate,
				objectiveName: objectiveDetail.objectiveName,
			});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [objectiveDetail]);

	const getMinDate = (date: any) => {
		const datesDifferenceInDays = moment(new Date()).isAfter(new Date(formatDate(date) || new Date()), 'days');
		return datesDifferenceInDays ? date : new Date();
	};
	const handleDescChange = () => {
		setObjDesc((prev) => !prev);
	};

	const onHandleAssignmentTypeClick = (event: any, item: any) => {
		setCurrentGoalId(item.goalTypeId);
		setGoalsAttribute({ ...goalsAttribute, goalTypeId: item.goalTypeId });
		if (item?.goalTypeId && parseInt(item.goalTypeId) === 1) {
			setShowTeamsOkr(true);
			getUserTeams();
		} else {
			setShowChips(false);
			setSelectedTeams([]);
			objectiveDetail.teamOkrRequests = [];
		}
	};

	const callTreeNodes = () => {
		getUserTeams();
		setShowTeamsOkr(true);
	};

	const getUserTeams = async () => {
		setApiCalled(true);
		const apiRes = await props.getUserTeamsData('?goalType=1');
		setTreeNodesData(null);
		setApiCalled(false);
		if (apiRes && apiRes.status === Enums.STATUS_SUCCESS) {
			setTeamsLoading(false);
			const filteredDataset = apiRes?.data?.entityList.filter((item: any) => item.membersCount > 0);
			setTeamDetails(filteredDataset || []);
			prepareTeamData(filteredDataset || []);
		}
	};
	const prepareTeamNodeData = (orgData: any, secondaryText?: string) => {
		return {
			id: orgData.organisationId,
			fullname: orgData.organisationName,
			membersCount: orgData.membersCount,
			children: [],
			secondaryText: secondaryText,
			imagePath: orgData.imagePath,
			isParent: true,
		};
	};
	const prepareTeamData = (data: any) => {
		let completeOrgData: any = [];
		for (let ii = 0; ii < data?.length; ii++) {
			let orgData = data[ii];
			let teamObj = prepareTeamNodeData(orgData, orgData.parentName);
			completeOrgData.push(teamObj);
		}
		setTotalCount(completeOrgData.length);
		let selVal: string[] = [];
		selectedTeams.forEach((selectedT: any) => {
			completeOrgData.forEach((orgData: any) => {
				if (orgData.id == selectedT.id) {
					orgData.isChecked = true;
					orgData.selected = true;
				}
			});
		});
		setTreeNodesData(completeOrgData);
		setCompleteOrgData(completeOrgData);
		setSelectedValues(selVal);
	};

	const searchNode = (searchString: any) => {
		let filteredData: any = [];
		if (searchString.target.value.length > 3) {
			for (let kk = 0; kk < teamDetails.length; kk++) {
				if (completeOrgData[kk].fullname.toLowerCase().indexOf(searchString.target.value.toLowerCase()) > -1) {
					filteredData.push(completeOrgData[kk]);
				}
			}
			setTreeNodesData(filteredData);
		} else {
			setTreeNodesData(completeOrgData);
		}
	};
	const setDeletedNodes = (nodes: any) => {
		setGoalsAttribute({ ...goalsAttribute, teamOkrRequests: nodes });
		objectiveDetail.teamOkrRequests = nodes;
		setSelectedTeams(nodes);
	};

	const linkSelectedOwner = (selectedLink: any) => {
		//setLinkOwnerOpen(false);
		setGoalsAttribute({
			...goalsAttribute,
			owner: selectedLink.employeeId,
			ownerDesignation: selectedLink.designation,
			ownerEmailId: selectedLink.employeeId,
			ownerFirstName: selectedLink.firstName,
			ownerLastName: selectedLink.lastName,
			ownerImagePath: selectedLink.imagePath,
			ownerEmployeeCode: selectedLink.employeeCode,
		});
		setAddContributorOpen(false);
	};

	const onHandleLinkOwnerClick = async () => {
		//setlinkOwnerLoading(true);
		//setLinkOwnerOpen(true);
		// setTimeout(function () {
		// 	let element = document.getElementById('owner-link');
		// 	if (element) {
		// 		element.scrollIntoView();
		// 	}
		// }, 200);
		setshowTeamsUsersOnly(false);
		let tId =
			goalDetail?.okr?.teamId == undefined ? goalsAttribute?.teamOkrRequests[0]?.teamId : goalDetail?.okr?.teamId;
		const apiRes = await props.getLinkObjectiveData(`teamId=${tId}`);
		if (apiRes && apiRes.status === Enums.STATUS_SUCCESS) {
			apiRes.data.entity.teamEmployees.map((teamItem: any) => {
				teamItem.organisationName = apiRes.data.entity.organisationName;
			});
			setLinkObjectiveData(apiRes.data.entity.teamEmployees);
			setshowTeamsUsersOnly(true);
		}
		//setlinkOwnerLoading(false);
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	const [addContributorOpen, setAddContributorOpen] = useState<boolean>(false);
	const [addContributorAnchorEl, setAddContributorAnchorEl] = useState<HTMLElement | null>(null);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	return (
		<Fragment>
			<Box className='okr-drawer-content'>
				<Box className='okr-drawer-content-inner'>
					<form className='okr-attributes-form' noValidate autoComplete='off'>
						<Box className='obj-label-name'>
							<TextField
								label={t('objectiveLabel')}
								placeholder={t('TypeObjectiveName')}
								InputProps={{ 'aria-label': t('objectiveLabel'), disableUnderline: true, autoFocus: true }}
								fullWidth
								multiline
								rows={2}
								InputLabelProps={{
									shrink: true,
								}}
								error={(goalAttrDateError.type === 'objectiveName' && goalAttrDateError?.error) || ''}
								helperText={(goalAttrDateError.type === 'objectiveName' && goalAttrDateError?.helperText) || ''}
								value={goalsAttribute.objectiveName}
								onChange={(event: any) => {
									setIsSaveDisabled(false);
									setGoalsAttribute({ ...goalsAttribute, objectiveName: event.target.value });
								}}
							/>
						</Box>
						<Box className='desc-action'>
							<Button className={`button-blue-text ${objDesc ? '' : ''}`} onClick={handleDescChange}>
								{objDesc ? <DashIcon /> : <AddIconSvg />}
								{t('objectiveDescLabel')}
							</Button>
							{
								<Typography component='div'>
									<Grid component='label' container alignItems='center' spacing={1}>
										<Grid item>{t('publicLabel')}</Grid>
										<Grid item>
											<Switch
												name='checkedB'
												checked={
													goalsAttribute.isPrivate === false
														? goalsAttribute.isPrivate
														: objectiveDetail.isPrivate
														? objectiveDetail.isPrivate
														: goalsAttribute.isPrivate
												}
												onChange={(event) => {
													setIsSaveDisabled(false);
													if (event.target.checked) {
														onHandleAssignmentTypeClick(event, { goalTypeId: 2 });
													}
													setGoalsAttribute({ ...goalsAttribute, isPrivate: event.target.checked });
												}}
												disabled={goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal'}
											/>
										</Grid>
										<Grid item>{t('privateLabel')}</Grid>
									</Grid>
								</Typography>
							}
						</Box>
						<Collapse in={objDesc}>
							<Box className='obj-desc'>
								<OKRCKEditor
									className={'text-editor'}
									toolbarClassName={'text-editor-toolbar'}
									editorClassName={'text-editor-textarea'}
									placeholder={t('objectiveDescPlaceholder')}
									description={
										goalsAttribute.objectiveDescription
											? goalsAttribute.objectiveDescription
											: objectiveDetail.objectiveDescription
									}
									handleEditorChange={(value: any) => {
										setIsSaveDisabled(false);
										setGoalsAttribute({
											...goalsAttribute,
											objectiveDescription: value.toString('html') === '<p><br></p>' ? '' : value.toString('html'),
										});
									}}
								/>
							</Box>
						</Collapse>
						<Box className='assignment-type-div'>
							{!goalsAttribute.isPrivate && (
								<Box>
									{
										/*!objectiveDetail.isPrivate && (*/
										<Box className='okr-assign-btn-grp kr-assign-contributor-attr'>
											<Box className='kr-field-row assigned-btn'>
												<FormLabel component='legend'>{t('ObjectiveFor')}</FormLabel>
												{goalTypes && goalTypes.length ? (
													<ButtonGroup className='kr-btn-group' disableElevation variant='contained' color='primary'>
														{goalTypes.map((item: any) =>
															item.goalTypeId === 1 && goalsAttribute.isPrivate ? (
																''
															) : (
																<OKRButton
																	className={`teams-btn assign-${item?.name?.toLowerCase()} ${
																		item.goalTypeId === currentGoalId ? 'active' : ''
																	}`}
																	handleClick={(event: any) => {
																		onHandleAssignmentTypeClick(event, item);
																	}}
																	text={item.name}
																	icon={item.goalTypeId === Enums.ONE ? <TeamIcon /> : <IndividualIcon />}
																	disabled={
																		goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal'
																	}
																/>
															)
														)}
													</ButtonGroup>
												) : (
													<></>
												)}
												{goalsAttribute.goalTypeId === 1 && (selectedTeams == null || selectedTeams.length === 0) ? (
													<span className='error-span'>Please select a team</span>
												) : (
													<></>
												)}
											</Box>
										</Box>
										/*)*/
									}
								</Box>
							)}
							<TeamsOkr
								{...props}
								setSelectedTeams={setSelectedTeams}
								selectedTeams={selectedTeams}
								selectedValues={selectedValues}
								setSelectedValues={setSelectedValues}
								treeNodesData={treeNodesData}
								searchNode={searchNode}
								setTreeNodesData={setTreeNodesData}
								open={showTeamsOkr}
								setOpen={setShowTeamsOkr}
								callTreeNodes={callTreeNodes}
								showChips={showChips}
								setShowChips={setShowChips}
								teamsLoading={teamsLoading}
								setDataUpdated={setDataUpdated}
								setIsSaveDisabled={setIsSaveDisabled}
								editEnabled={goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal'}
								totalCount={totalCount}
								t={t}
								setDeletedNodes={setDeletedNodes}
								chartType={'okr'}
							></TeamsOkr>
						</Box>

						<Box>
							{!goalsAttribute.isPrivate && (
								<Box className='owner-box'>
									{
										/*!objectiveDetail.isPrivate && (*/
										<Box className='okr-assign-btn-grp kr-assign-contributor-attr owner-detail'>
											<Box className='kr-field-row assigned-btn'>
												<FormLabel component='legend'>{t('OKROwnerDetails')}</FormLabel>
												{goalsAttribute && goalsAttribute.owner && goalsAttribute.ownerFirstName ? (
													<Fragment>
														<Box
															className='teams-listing'
															onClick={(event) => {
																setCustomStyle(false);
																setAddContributorAnchorEl(
																	addContributorAnchorEl ? null : anchorEl || event.currentTarget
																);
																setAddContributorOpen(true);
																onHandleLinkOwnerClick();
															}}
														>
															<Box className='owner-info'>
																<ListItemAvatar>
																	<Avatar
																		className='avatar-default'
																		alt={`${goalsAttribute.ownerFirstName} ${goalsAttribute.ownerLastName}`}
																		src={goalsAttribute.ownerImagePath}
																	>
																		{getUserName({
																			firstName: goalsAttribute.ownerFirstName,
																			lastName: goalsAttribute.ownerLastName,
																			fullName: '',
																		})}
																	</Avatar>
																</ListItemAvatar>
																<Box className='contributor-info'>
																	<ListItemText
																		className='contributor-name'
																		primary={`${goalsAttribute.ownerFirstName} ${goalsAttribute.ownerLastName}`}
																		secondary={
																			loggedInUserDetail.employeeId === goalsAttribute.owner ? (
																				<Typography variant='body2'>Myself</Typography>
																			) : (
																				<></>
																			)
																		}
																	/>
																	<Typography variant='body2'>{goalsAttribute.ownerDesignation}</Typography>
																</Box>
															</Box>
															{goalsAttribute.goalTypeId === 1 && selectedTeams.length > 0 ? (
																<OKRButton icon={<DownFilledArrow />}></OKRButton>
															) : (
																<></>
															)}
														</Box>
													</Fragment>
												) : (
													<Fragment>
														<Box
															className='teams-listing'
															onClick={(event) => {
																setCustomStyle(false);
																setAddContributorAnchorEl(
																	addContributorAnchorEl ? null : anchorEl || event.currentTarget
																);
																setAddContributorOpen(true);
																onHandleLinkOwnerClick();
															}}
														>
															<Box className='owner-info'>
																<ListItemAvatar>
																	<Avatar
																		className='avatar-default'
																		alt={`${loggedInUserDetail.firstName} ${loggedInUserDetail.lastName}`}
																		src={loggedInUserDetail.imagePath}
																	>
																		{getUserName({
																			firstName: loggedInUserDetail.firstName,
																			lastName: loggedInUserDetail.lastName,
																			fullName: '',
																		})}
																	</Avatar>
																</ListItemAvatar>
																<Box className='contributor-info'>
																	<ListItemText
																		className='contributor-name'
																		primary={`${loggedInUserDetail.firstName} ${loggedInUserDetail.lastName}`}
																		secondary={<Typography variant='body2'>Myself</Typography>}
																	/>
																	<Typography variant='body2'>{loggedInUserDetail.designation}</Typography>
																</Box>
															</Box>
															{goalsAttribute.goalTypeId === 1 && selectedTeams.length > 0 ? (
																<OKRButton icon={<DownFilledArrow />}></OKRButton>
															) : (
																<></>
															)}
														</Box>
													</Fragment>
												)}
											</Box>
										</Box>
										/*)*/
									}
								</Box>
							)}
						</Box>

						<LinkOwnerPopover
							popperAddClassName={'link-objective-popover'}
							linkOwnerOpen={linkOwnerOpen}
							linkObjectiveData={linkObjectiveData}
							setLinkOwnerOpen={setLinkOwnerOpen}
							linkSelectedOwner={linkSelectedOwner}
							selectedLink={goalsAttribute.linkedObjective ? goalsAttribute.linkedObjective.objectiveId : ''}
							t={t}
							linkOwnerLoading={linkOwnerLoading}
						></LinkOwnerPopover>
						<Box className='date-settings'>
							<DatePicker
								currentCycleEndDate={currentCycleEndDate}
								durationCycleDetail={durationCycleDetail}
								value={goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate}
								handleDateChange={(date: any) => {
									if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
										updateGoalStartDate(date, true);
									} else {
										updateGoalStartDate(date, false);
									}
								}}
								name={''}
								showLabel={false}
								minDate={getMinDate(goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate)}
								maxDate={new Date(currentCycleEndDate)}
								error={(goalAttrDateError.type === 'dueDate' && goalAttrDateError?.error) || ''}
								helperText={(goalAttrDateError.type === 'dueDate' && goalAttrDateError?.helperText) || ''}
								format='MMM d, yyyy'
								handleKeyboardButtonClick={() => {}}
								disableToolbar={false}
								handleEndOfMonthDateSelection={(detail: any) => {
									setIsSaveDisabled(false);
									if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
										updateGoalStartDate(detail, true);
									} else {
										updateGoalStartDate(detail, false);
									}
								}}
							/>
							<DatePicker
								currentCycleEndDate={currentCycleEndDate}
								durationCycleDetail={durationCycleDetail}
								value={goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate}
								handleDateChange={(date: any) => {
									setIsSaveDisabled(false);
									if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
										updateGoalDueDate(date, true);
									} else {
										updateGoalDueDate(date, false);
									}
								}}
								name={''}
								showLabel={true}
								minDate={objectiveDetail.startDate}
								maxDate={currentCycleEndDate}
								error={''}
								helperText={''}
								format='MMM d, yyyy'
								handleKeyboardButtonClick={() => {}}
								disableToolbar={false}
								handleEndOfMonthDateSelection={(detail: any) => {
									if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
										updateGoalDueDate(detail.endOfMonthDate, true);
									} else {
										updateGoalDueDate(detail.endOfMonthDate, false);
									}
								}}
							/>
						</Box>
					</form>
				</Box>
			</Box>
			{showTeamsUsersOnly && (
				<SearchOwnerPopover
					{...props}
					addContributorAnchorEl={addContributorAnchorEl}
					addContributorOpen={addContributorOpen}
					setAddContributorOpen={setAddContributorOpen}
					setAddContributorAnchorEl={setAddContributorAnchorEl}
					isCustomStyle={customStyle}
					onSelectedUser={() => {}}
					popperAnchorOrigin={{
						vertical: 'bottom',
						horizontal: 'right',
					}}
					searchPlaceHolderText={t('SearchOwner')}
					handleSearchUserInputChange={handleSearchUserInputChange}
					linkObjectiveData={linkObjectiveData}
					showTeamsUsersOnly={showTeamsUsersOnly}
					linkSelectedOwner={linkSelectedOwner}
				/>
			)}
		</Fragment>
	);
};
