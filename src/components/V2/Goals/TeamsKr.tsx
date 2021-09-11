import React, { Fragment, useState, useCallback, useEffect } from 'react';
import noRecordFound from '../../../images/search-placeholder.svg';
import {
	Avatar,
	Box,
	Typography,
	ListItem,
	Checkbox,
	ListItemIcon,
	ListItemText,
	Collapse,
	List,
	TextField,
	InputAdornment,
	Button,
	Chip,
	Popper,
	Grow,
	ClickAwayListener,
	FormLabel,
} from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor, formatDate, getMonthDate } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import { TeamContributorDetail } from './KeyResult/TeamContributorDetail';
import { AddIconSvg, SearchIcon } from '../../../config/svg/CommonSvg';
import _ from 'lodash';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import DatePicker from '../../../components/Common/DatePicker';
import { Enums } from '../../../config/enums';
import { NumberFormatComponent } from '../../Common/NumberFormat';
import { NumbersIcon, PercentageIcon } from '../../../config/svg/MyGoalSvg';
import moment from 'moment';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { SearchUsers } from '../../Common/SearchUsers';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';
import { AvatarGroup } from '@material-ui/lab';
import { OKRButton } from '../../Common/OKRButton';

export const TeamsKr: React.FC<any> = (props) => {
	const {
		treeNodesData,
		open,
		teamsLoading,
		t,
		setOpen,
		keyAttribute,
		selectedContributorDetails,
		okrMasterData,
		contributorDetails,
		deleteContributor,
		setSelectedValues,
		onSaveTeamContributorsDetailClick,
		completeOrgData,
		setTreeNodesData,
		getCurrencyIcon,
		selectedMetricDetail,
		selectedValues,
		keyData,
		onSelectedUser,
		handleSearchUserInputChange,
		searchPlaceHolderText,
	} = props;
	const [modalProps, setModalProps] = useState<any>({
		open: false,
		data: null,
		message: '',
	});
	const [nextClicked, setNextClicked] = useState<boolean>(false);
	const [selectedTeamIds, setSelectedTeamIds] = useState<any[]>([]);
	const [isParentChecked, setIsParentChecked] = useState<boolean>(false);
	const [isParentOpen, setIsParentOpen] = useState<boolean>(true);
	const [isParentCheckboxClicked, setIsParentCheckboxClicked] = useState<boolean>(false);
	const [currentScreen, setCurrentScreen] = useState<number>(0);
	const [selectedUsersData, setSelectedUsersData] = useState<any[]>([]);
	const [searchTeamUsers, setSearchTeamUsers] = useState<any[]>([]);
	const [openTarget, setOpenTarget] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	useEffect(() => {
		if (completeOrgData && completeOrgData.length > 0 && completeOrgData[0].children.length > 0) {
			let users: any[] = [];
			completeOrgData[0].children.forEach((child: any) => {
				users.push({
					...child,
					firstName: child.fullName,
					lastName: '',
					designation: child.secondaryText,
				});
			});
			setSearchTeamUsers(users);
		}
	}, [completeOrgData]);

	useEffect(() => {
		setSelectedTeamIds(selectedValues);
	}, [selectedValues]);

	const handleClose = () => {
		setOpen(false);
		setCurrentScreen(0);
		setIsParentChecked(false);
	};

	const deleteContributorFromKR = async (contributor: any, showMessage: boolean) => {
		await deleteContributor(contributor, false, showMessage);
	};

	const handleCloseModal = (e: any, action: any) => {
		if (action === 1) {
			setModalProps({
				...modalProps,
				open: false,
			});
			let showMessage = false;
			let total = modalProps.data.missingContributor.length;
			let counter = 0;
			modalProps.data.missingContributor.forEach((contributor: any) => {
				let childId = contributor.split('_')[1];
				let contributorIs = contributorDetails.filter((cont: any) => childId == cont.employeeId);
				if (contributorIs.length > 0) {
					counter++;
					if (total === counter) {
						showMessage = true;
					}
					deleteContributorFromKR(contributorIs[0], showMessage);
				}
			});
			setSelectedValues(modalProps.data.selectedT);
			handleClose();
			let selectedTeamsData: any[] = [];
			treeNodesData[0].children.forEach((child: any) => {
				if (modalProps.data.selectedT.indexOf(child.id.toString()) !== -1) {
					selectedTeamsData.push(child);
				}
			});
			onSaveTeamContributorsDetailClick(modalProps.data.event, modalProps.data.krContributorDetail, selectedTeamsData);
			setCurrentScreen(0);
		} else {
			setModalProps({
				...modalProps,
				data: null,
			});
		}
	};

	const onSaveContributorDetailClick = (event: any, krContributorDetail: any) => {
		let missingContributor: any[] = [];
		let selectedT: any[] = [];
		if (selectedValues.length > 0) {
			selectedValues.forEach((selectedVal: any) => {
				let exists = false;
				selectedTeamIds.forEach((existingTeam: any) => {
					if (existingTeam === selectedVal) {
						exists = true;
					}
				});
				if (!exists) {
					missingContributor.push(selectedVal);
				}
			});
		}
		selectedTeamIds.forEach((existingTeam: any) => {
			selectedT.push(existingTeam);
		});
		if (missingContributor.length > 0) {
			setModalProps({
				open: true,
				message: t('deleteContributorFromTeam'),
				data: {
					missingContributor: missingContributor,
					selectedT: selectedT,
					event: event,
					krContributorDetail: krContributorDetail,
				},
			});
		} else {
			setSelectedValues(selectedT);
			handleClose();
			let selectedTeamsData: any[] = [];
			treeNodesData[0].children.forEach((child: any) => {
				if (selectedT.indexOf(child.id.toString()) !== -1) {
					selectedTeamsData.push(child);
				}
			});
			onSaveTeamContributorsDetailClick(event, krContributorDetail, selectedTeamsData);
			setCurrentScreen(0);
		}
	};

	const prepareContributorList = () => {
		let selectedT: any[] = [];
		selectedTeamIds.forEach((existingTeam: any) => {
			selectedT.push(existingTeam);
		});

		let selectedTeamsData: any[] = [];
		treeNodesData[0].children.forEach((child: any) => {
			if (selectedT.indexOf(child.id.toString()) !== -1) {
				selectedTeamsData.push(child);
			}
		});
		setSelectedUsersData(selectedTeamsData);
	};

	const handleCancel = () => {
		setCurrentScreen(0);
		handleClose();
	};

	const handleBack = (screenNum: number) => {
		setCurrentScreen(screenNum);
	};

	const handleInputThrottled = (value: any) => {
		delayedQuery(value, completeOrgData, treeNodesData, selectedTeamIds);
	};

	const delayedQuery = useCallback(
		_.debounce(
			(searchString, fullTreeData, tNodeData, selectedTeams) =>
				_handleSearch(searchString, fullTreeData, tNodeData, selectedTeams),
			500
		),
		[]
	);

	const _handleSearch = (searchString: any, fullTreeData: any[], tNodeData: any[], selectedTeams: any[]) => {
		let filteredData = [];
		let objData: any[] = Object.assign([], fullTreeData);
		let treeData1 = [];
		let treeData: any = tNodeData;
		let element: any;
		if (treeData && treeData.length > 0) {
			element = Object.assign({}, treeData[0]);
		} else {
			element = Object.assign({}, fullTreeData[0]);
		}
		let childData: any[] = [];
		if (fullTreeData && fullTreeData.length > 0) {
			let hasParent = false;
			if (selectedTeams.indexOf(fullTreeData[0].id.toString()) !== -1) {
				element.expanded = true;
				element.isChecked = true;
				fullTreeData[0].expanded = true;
				fullTreeData[0].isChecked = true;
				hasParent = true;
			}
			fullTreeData[0].children.forEach((child: any, key: any) => {
				let childIndex = -1;
				if (element.children) {
					childIndex = element.children.findIndex((child1: any) => child.id == child1.id);
				}
				if (childIndex > -1) {
					childData.push(element.children[childIndex]);
					element.expanded = true;
				} else {
					childData.push(child);
				}
				if (selectedTeams.indexOf(childData[key].id.toString()) !== -1) {
					childData[key].isChecked = true;
					childData[key].hasForm = true;
				} else {
					childData[key].isChecked = false;
					childData[key].hasForm = false;
				}
			});
			if (hasParent === false) {
				element.expanded = true;
				element.isChecked = false;
			}
			element.children = childData;
			objData[0] = element;
			treeData1.push(element);
		}
		if (searchString.length >= 3) {
			let teamData = objData[0];
			let dataToAdd = Object.assign({});
			if (teamData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
				dataToAdd = teamData;
			} else if (teamData.children && teamData.children.length > 0) {
				let childToAdd: any[] = [];
				teamData.children.forEach((childData: any) => {
					if (childData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
						childToAdd.push(childData);
					}
				});
				if (childToAdd.length > 0) {
					dataToAdd = Object.assign(dataToAdd, teamData);
					dataToAdd.expanded = true;
					dataToAdd.children = childToAdd;
				}
			}
			if (Object.keys(dataToAdd).length > 0) {
				filteredData.push(dataToAdd);
			}
			setTreeNodesData(filteredData);
		} else {
			setTreeNodesData(treeData1);
		}
	};

	const handleNext = async (screenNumber: number) => {
		handleInputThrottled('');
		setCurrentScreen(screenNumber);
		if (screenNumber === 1) {
			prepareContributorList();
		}
	};

	const parentOpen = () => {
		setIsParentOpen(!isParentOpen);
	};

	const parentSelected = (item: any, e: any) => {
		let isChecked: boolean = e.target.checked;
		setIsParentChecked(isChecked);
		let selectedIds: any[] = [];
		if (isChecked === true) {
			item.children.forEach((child: any) => {
				selectedIds.push(child.id);
			});
		}
		setSelectedTeamIds(selectedIds);
		setIsParentCheckboxClicked(isChecked);
	};

	const childSelected = (item: any, e: any) => {
		let isChecked: boolean = e.target.checked;
		let selectedIds: any[] = Object.assign([], selectedTeamIds);
		const index = selectedTeamIds.indexOf(item.id, 0);
		if (isChecked === true && index === -1) {
			selectedIds.push(item.id);
		} else if (isChecked === false) {
			if (index > -1) {
				selectedIds.splice(index, 1);
			}
		}
		setSelectedTeamIds(selectedIds);
		setIsParentChecked(completeOrgData[0].children.length === selectedIds.length);

		if (isChecked === false) {
			setIsParentCheckboxClicked(
				completeOrgData[0].children.length > selectedIds.length ? false : isParentCheckboxClicked
			);
		}
	};

	const checkNumber = (value: any, oldValue: any) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (selectedMetricDetail.selectedMetric.metricId && selectedMetricDetail.selectedMetric.metricId === 2) {
			// this is for decimal
			if (value === '' || regexpWithDecimal.test(value)) {
				return parseFloat(!Boolean(value) ? 0 : value);
			} else {
				return oldValue;
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
				return parseInt(!Boolean(value) ? 0 : value);
			} else {
				return oldValue;
			}
		}
	};
	const getDateDifference = (date: any, otherDate: any, keyName: string) => {
		const datesDifferenceInDays = moment(new Date(otherDate || new Date())).isAfter(
			new Date(formatDate(date) || new Date()),
			'days'
		);
		const daysDiff = moment(new Date(formatDate(date) || new Date())).diff(
			moment(new Date(otherDate || new Date())),
			'days'
		);
		return keyName === 'dueDate' ? (daysDiff > 0 ? date : '') : datesDifferenceInDays ? date : '';
	};
	const getValidField = (field: string, fieldType: string, value: any, treeData: any) => {
		if (fieldType === 'date') {
			let otherKey = 'dueDate';
			let errorMsg = 'Start date should be greater than due date';
			if (field === 'dueDate') {
				otherKey = 'startDate';
				errorMsg = 'Due date should not be lesser than start date';
			}
			if (treeData[otherKey]) {
				treeData[field] = getDateDifference(value, treeData[otherKey], field);
			} else {
				treeData[field] = value;
			}
			if (treeData[field] === '') {
				if (treeData['invalid']) {
					treeData['invalid'][field] = errorMsg;
				} else {
					treeData['invalid'] = {};
					treeData['invalid'][field] = errorMsg;
				}
			} else if (treeData['invalid']) {
				delete treeData['invalid'][field];
			}
		} else {
			treeData[field] = checkNumber(value, treeData[field]);
			if (treeData['targetValue'] && treeData['startValue'] && treeData['targetValue'] == treeData['startValue']) {
				if (treeData['invalid']) {
					treeData['invalid']['targetValue'] = 'Current and Target value is same';
				} else {
					treeData['invalid'] = { targetValue: 'Current and Target value is same' };
				}
			} else if (
				treeData['targetValue'] &&
				treeData['startValue'] &&
				treeData['targetValue'] != treeData['startValue'] &&
				treeData['invalid']
			) {
				delete treeData['invalid']['targetValue'];
			}
		}
		return treeData;
	};
	const valueChanged = (field: any, fieldType: any, value: any, treeData: any) => {
		if (fieldType === 'date') {
			value = formatDate(value);
		}
		let nodeData: any = getValidField(field, fieldType, value, treeData);
		let treeData1 = Object.assign([], treeNodesData);
		treeData1[0].children.forEach((element: any) => {
			if (element.id === nodeData.id) {
				element = nodeData;
			}
		});
		setTreeNodesData(treeData1);
	};
	const resetForm = (nodeData: any) => {
		nodeData['dueDate'] = keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate;
		nodeData['startDate'] = keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate;
		nodeData['startValue'] = keyAttribute.startValue ? keyAttribute.startValue : keyData.startValue;
		nodeData['targetValue'] = keyAttribute.targetValue ? keyAttribute.targetValue : keyData.targetValue;
		delete nodeData['invalid'];
		let treeData = Object.assign([], treeNodesData);
		setTreeNodesData(null);
		treeData[0].children.forEach((element: any) => {
			if (element.id === nodeData.id) {
				element = nodeData;
			}
		});
		setTreeNodesData(treeData);
	};

	const handleDrawerClose = (event: any, action: string) => {};

	const getCurrencyIconSpan = () => {
		let icon: any = '';
		if (props.selectedMetricDetail.selectedMetric.name === 'Percentage') {
			icon = <PercentageIcon />;
		} else if (props.selectedMetricDetail.selectedMetric.name === 'Numbers') {
			icon = <NumbersIcon />;
		} else {
			icon = props.getCurrencyIcon(
				props.selectedMetricDetail.selectedCurrencyDetail?.name
					? props.selectedMetricDetail.selectedCurrencyDetail.name
					: 'Dollar'
			);
		}
		return <span className='currency-span'>{icon}</span>;
	};

	const userSelected = (user: any) => {
		//childSelected(user, {target:{checked:true}})
		setTimeout(function () {
			let element = document.getElementById('custom-scroll-id-' + user.id);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}, 100);
	};
	const handleTarget = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenTarget(anchorEl ? false : true);
	};

	return (
		<Fragment>
			{open ? (
				<Box
					className={
						keyAttribute && !keyAttribute.goalKeyId ? 'createdPopover' : 'contributor-details-popover teams-section-kr'
					}
				>
					<OKRDrawer
						open={open}
						transitionDuration={{ enter: 500, exit: 1000 }}
						headerTitle={t('letsAssignContributor')}
						children={
							<Box className='okr-drawer-content'>
								{currentScreen === 2 ? (
									<Box className='contributors contibutor-score teams-data'>
										<Box className='tree-view-popover'>
											<TeamContributorDetail
												t={t}
												selectedContributorDetails={selectedContributorDetails}
												keyAttribute={keyAttribute}
												okrMasterData={okrMasterData}
												onHandleCancelClick={handleCancel}
												handleBack={handleBack}
												onSaveContributorDetailClick={onSaveContributorDetailClick}
											></TeamContributorDetail>
										</Box>
										{modalProps && modalProps.open && (
											<AlertDialog
												module='organization'
												message={modalProps.message}
												handleCloseModal={handleCloseModal}
												modalOpen={modalProps.open}
											/>
										)}
									</Box>
								) : currentScreen === 1 ? (
									<Box className='assign-target-panel'>
										<Box className='kr-contributor-listing' onClick={() => {}}>
											<Box className='kr-contributor-list-head'>
												<List component='ul'>
													<ListItem className='user-col1'>
														<Typography variant='body2'>{t('nameLabel')}</Typography>
													</ListItem>
													<ListItem className='user-col2'>
														<Typography variant='body2'>{t('startTarget')}</Typography>
													</ListItem>
													<ListItem className='user-col3'>
														<Typography variant='body2'>{t('commonDueDate')}</Typography>
													</ListItem>
												</List>
											</Box>

											<Box className='kr-contributor-list-content'>
												{selectedUsersData.length > 0 &&
													selectedUsersData.map((selectedUser: any) => (
														<Box className='kr-contributor-list-row'>
															<Box>
																<List component='ul'>
																	<ListItem className='user-col1'>
																		<Box display='flex'>
																			<Box className='contributors'>
																				<AvatarGroup className='contributor-list'>
																					{selectedUser && selectedUser.imagePath ? (
																						<Avatar alt={`${selectedUser.fullname}`} src={selectedUser.imagePath} />
																					) : (
																						<Avatar
																							style={{
																								backgroundColor: getRandomBackgroundColor(
																									selectedUser.backGroundColorCode
																								),
																								color: getRandomColor(selectedUser.colorCode),
																							}}
																						>
																							{getUserName({
																								firstName: '',
																								lastName: '',
																								fullName: selectedUser.fullName,
																							})}
																						</Avatar>
																					)}
																				</AvatarGroup>
																			</Box>
																			<Box className='contributor-user-info'>
																				<Typography variant='h4'>{selectedUser.fullName}</Typography>
																				<Typography variant='body2'>
																					{selectedUser.secondaryText ? (
																						<span className='secondary-text-span'>{selectedUser.secondaryText}</span>
																					) : (
																						''
																					)}
																				</Typography>
																				{console.log(selectedUser)}
																				<Box className='teams-chips'>
																					<Chip label={'Team Name'} />
																				</Box>
																			</Box>
																		</Box>
																	</ListItem>
																	<ListItem className='user-col2'>
																		<Typography variant='body1'>
																			{getCurrencyIconSpan()}
																			{selectedUser.startValue} / {getCurrencyIconSpan()}
																			{selectedUser.targetValue}
																		</Typography>
																		<OKRButton
																			className='target-btn'
																			disabled={false}
																			icon={<AddIconSvg />}
																			text={t('target')}
																			handleClick={handleTarget}
																		/>
																		<Popper
																			className='popper-progress-bar popper-contributor-progress'
																			open={openTarget}
																			anchorEl={anchorEl || null}
																			placement='bottom'
																			//transition
																		>
																			{({ TransitionProps }) => (
																				<Grow {...TransitionProps}>
																					<ClickAwayListener onClickAway={handleClose}>
																						<Box className='popper-inner'>
																							<Box className='kr-metrics-fileds'>
																								<Box className='kr-metrics-fileds-wrap'>
																									<Box display='flex'>
																										<TextField
																											value={'0'}
																											className='current-value'
																											label={t('start')}
																											placeholder='0'
																											fullWidth
																											InputLabelProps={{
																												shrink: true,
																											}}
																											InputProps={{
																												startAdornment: (
																													<InputAdornment position='start'>
																														<PercentageIcon />
																													</InputAdornment>
																												),
																											}}
																										/>
																										<Box className='matrics-field-seprator' component='span'>
																											{'/'}
																										</Box>
																										<TextField
																											value={'0'}
																											className='target-value'
																											label={t('target')}
																											placeholder='0'
																											fullWidth
																											InputLabelProps={{
																												shrink: true,
																											}}
																											InputProps={{
																												startAdornment: (
																													<InputAdornment position='start'>
																														<PercentageIcon />
																													</InputAdornment>
																												),
																											}}
																										/>
																									</Box>
																								</Box>
																							</Box>
																						</Box>
																					</ClickAwayListener>
																				</Grow>
																			)}
																		</Popper>
																	</ListItem>
																	<ListItem className='user-col3'>
																		<Box className='date-settings'>
																			<Box className='calender-date'>{getMonthDate(selectedUser.dueDate)}</Box>
																			<Typography variant='body2'>
																				{props.goalDetail && props.goalDetail?.okr?.goalTypeId
																					? props.goalDetail.okr.dueCycle
																					: props.objectiveDetail.dueCycle}
																			</Typography>
																		</Box>
																	</ListItem>
																</List>
															</Box>
														</Box>
													))}
											</Box>
										</Box>
									</Box>
								) : (
									<Box className='assign-contributor-panel'>
										{/* <div className='search-btn'>
												<div className='search-icon'>
													<SearchIcon />
												</div>
												<InputBase
													placeholder={t('searchTeamMember')}
													className='search-area'
													autoFocus={true}
													onChange={(e: any) => handleInputThrottled(e.target.value)}
												/>
											</div> */}
										{treeNodesData != null && treeNodesData.length > 0 ? (
											<Fragment>
												<Box className='contributor-search'>
													<SearchUsers
														module={'myGoal'}
														{...props}
														onSelectedUser={() => {}}
														onInputChange={() => {}}
														showTeamsUsersOnly={true}
														linkObjectiveData={searchTeamUsers}
														linkSelectedOwner={userSelected}
														placeHolderText={t('SearchTeamOtherColleague')}
													/>
												</Box>
												<Box className='teams-nested-list'>
													<List component='div' disablePadding className='assigned-team-list'>
														{treeNodesData != null && treeNodesData.length > 0 ? (
															treeNodesData.map((item: any) => (
																<Fragment>
																	<ListItem button className='assigned-team' id={`custom-scroll-id-${item.id}`}>
																		<ListItemIcon>
																			<Checkbox
																				inputProps={{ 'aria-label': 'uncontrolled-checkbox' }}
																				onChange={(e) => {
																					parentSelected(item, e);
																				}}
																				checked={isParentChecked}
																				indeterminate={
																					selectedTeamIds.length === 0
																						? false
																						: completeOrgData &&
																						  completeOrgData[0].children.length > selectedTeamIds.length
																						? true
																						: false
																				}
																			/>
																		</ListItemIcon>
																		<ListItemText>
																			<UserInfo userInfo={item} chartProps={props} />
																		</ListItemText>
																	</ListItem>
																	<Collapse in={open} timeout='auto' unmountOnExit className='assigned-team-members'>
																		<List component='div' disablePadding>
																			{item.children.map((child: any) => (
																				<ListItem id={`custom-scroll-id-${child.id}`} button>
																					<ListItemIcon>
																						<Checkbox
																							inputProps={{ 'aria-label': 'uncontrolled-checkbox' }}
																							checked={selectedTeamIds.indexOf(child.id) !== -1}
																							onChange={(e) => {
																								childSelected(child, e);
																							}}
																						/>
																					</ListItemIcon>
																					<ListItemText>
																						<UserInfo userInfo={child} chartProps={props} />
																					</ListItemText>
																				</ListItem>
																			))}
																		</List>
																	</Collapse>
																</Fragment>
															))
														) : (
															<></>
														)}
													</List>
												</Box>
											</Fragment>
										) : teamsLoading ? (
											<Box className='teams-loader'>
												<span>Loading...</span>
											</Box>
										) : (
											<Box className='search-no-record ' display='flex' justifyContent='center'>
												<Box className='no-record-message' textAlign='center'>
													<Typography variant='h2' component='h2'>
														{t('CommonOOPS')}
													</Typography>
													<Typography variant='h3' component='h3'>
														{t('globalSearchNoRecord')}
													</Typography>
													<img alt={t('globalSearchNoRecord')} src={noRecordFound} />
												</Box>
											</Box>
										)}
									</Box>
								)}
							</Box>
						}
						moreButton={false}
						handleDrawerClose={handleCancel}
						handleSaveClick={(event: any) => {
							if (currentScreen === 2) {
								handleDrawerClose(event, 'save');
							} else if (currentScreen === 1) {
								handleNext(2);
							} else {
								handleNext(1);
							}
						}}
						handleCancelClick={handleCancel}
						hideDefaultButton={false}
						isSaveButtonDisabled={false}
						saveButtonText={'Next'}
						showBackButton={currentScreen !== 0}
						backButton={
							<Button
								className='backBtn'
								onClick={() => {
									if (currentScreen === 2) {
										handleBack(1);
									} else if (currentScreen === 1) {
										handleNext(0);
									}
								}}
							>
								{<KeyboardBackspaceIcon />}
								{t('back')}
							</Button>
						}
						drawerClassName={'okr-right-panel kr-sub-panel'}
					/>
				</Box>
			) : (
				<span></span>
			)}
		</Fragment>
	);
};

export const UserInfo = (props: any) => {
	let kr = props.userInfo;
	return (
		<Box className='assigned-team-info'>
			<Box className='MuiListItemAvatar-root'>
				{kr && kr.imagePath ? (
					<Avatar alt={`${kr.fullname}`} src={kr.imagePath} />
				) : (
					<Avatar
						style={{
							backgroundColor: getRandomBackgroundColor(kr.backGroundColorCode),
							color: getRandomColor(kr.colorCode),
						}}
					>
						{getUserName({
							firstName: '',
							lastName: '',
							fullName: kr.fullName,
						})}
					</Avatar>
				)}
			</Box>
			<Box className='contributor-info'>
				<ListItemText className={`contributor-name`}>
					<Typography variant='body1'>{kr.fullName}</Typography>
					{kr.isParent && (
						<Typography
							variant='body2'
							style={{
								backgroundColor: getRandomBackgroundColor(kr.parentTeamBackGroundColorCode),
								color: getRandomColor(kr.parentTeamColorCode),
							}}
						>
							{kr.secondaryText}
						</Typography>
					)}
				</ListItemText>
				{kr.isParent ? (
					<Typography variant='body2'>
						{kr.teamCount !== undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams</span> : ''}
						{kr.membersCount !== undefined && kr.teamCount !== undefined ? (
							<span className='secondary-text-span'> | </span>
						) : (
							''
						)}
						{kr.membersCount !== undefined ? (
							<span className='secondary-text-span'>{kr.membersCount} Members</span>
						) : (
							''
						)}
					</Typography>
				) : (
					<Typography variant='body2'>
						{kr.secondaryText ? <span className='secondary-text-span'>{kr.secondaryText}</span> : ''}
					</Typography>
				)}
			</Box>
		</Box>
	);
};

export const PageFormSection = (props: any) => {
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');
	const valueChanged = (value: any, field: any, type: any) => {
		if (field === 'startDate') {
			setStartDate(formatDate(value));
			props.valueChanged(field, type, value, props.data);
		} else if (field === 'dueDate') {
			setEndDate(formatDate(value));
			props.valueChanged(field, type, value, props.data);
		} else {
			props.valueChanged(field, type, value, props.data);
		}
	};
	const resetForm = () => {
		props.resetForm(props.data);
	};
	return (
		<div className='team-expanded-form'>
			<Box display='flex' justifyContent='space-between'>
				{props.data.isParent === true ? (
					<UserAvatarGroup
						contributorDetails={props.data.children}
						avatarClassName='contributor-people-img'
						avatarGroupClassName='contributor-user-avatar'
					/>
				) : (
					<span className='avatar-box'></span>
				)}

				<span className='disp-flex reset' onClick={resetForm}>
					Reset
				</span>
			</Box>

			<div className='assign-target-title disp-flex'>
				{props.selectedMetricDetail.selectedMetric.metricId &&
				props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
				props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
					<span className='assign-title disp-flex'>Assign a Target</span>
				) : (
					<span className='assign-title disp-flex'></span>
				)}
			</div>
			<Box className='date-settings'>
				<DatePicker
					id={'kr-start-date'}
					name={''}
					showLabel={false}
					value={props.data['startDate'] ? props.data['startDate'] : startDate ? startDate : ''}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					module='key-attribute'
					handleDateChange={(date: any) => {
						valueChanged(date, 'startDate', 'date');
					}}
					error={props.data['invalid'] && props.data['invalid']['startDate'] ? true : false}
					helperText={
						props.data['invalid'] && props.data['invalid']['startDate'] ? props.data['invalid']['startDate'] : ''
					}
				/>
				<DatePicker
					id={'kr-due-date'}
					name={''}
					showLabel={true}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					value={props.data['dueDate'] ? props.data['dueDate'] : endDate ? endDate : ''}
					handleDateChange={(date: any) => {
						valueChanged(date, 'dueDate', 'date');
					}}
					error={props.data['invalid'] && props.data['invalid']['dueDate'] ? true : false}
					helperText={props.data['invalid'] && props.data['invalid']['dueDate'] ? props.data['invalid']['dueDate'] : ''}
				/>
			</Box>
			{props.selectedMetricDetail.selectedMetric.metricId &&
			props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
			props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
				<Box className='kr-metrics-fileds'>
					<Box display='flex'>
						<TextField
							className='current-value'
							label={'Current'}
							placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
							value={props.data['startValue']}
							fullWidth
							onChange={(e) => {
								valueChanged(e.target.value, 'startValue', 'text');
							}}
							inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
							InputProps={{
								...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
									inputComponent: NumberFormatComponent,
								}),
								startAdornment: (
									<InputAdornment position='start'>
										{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
											<PercentageIcon />
										) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
											<NumbersIcon />
										) : (
											props.getCurrencyIcon(
												props.selectedMetricDetail.selectedCurrencyDetail?.name
													? props.selectedMetricDetail.selectedCurrencyDetail.name
													: 'Dollar'
											)
										)}
									</InputAdornment>
								),
							}}
							error={props.data['invalid'] && props.data['invalid']['startValue'] ? true : false}
							helperText={
								props.data['invalid'] && props.data['invalid']['startValue'] ? props.data['invalid']['startValue'] : ''
							}
						/>
						<Box className='matrics-field-seprator' component='span'>
							{'/'}
						</Box>
						<TextField
							className='target-value'
							label={'Target'}
							placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
							value={props.data['targetValue']}
							fullWidth
							onChange={(e) => {
								valueChanged(e.target.value, 'targetValue', 'text');
							}}
							inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
							InputProps={{
								...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
									inputComponent: NumberFormatComponent,
								}),
								startAdornment: (
									<InputAdornment position='start'>
										{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
											<PercentageIcon />
										) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
											<NumbersIcon />
										) : (
											props.getCurrencyIcon(
												props.selectedMetricDetail.selectedCurrencyDetail?.name
													? props.selectedMetricDetail.selectedCurrencyDetail.name
													: 'Dollar'
											)
										)}
									</InputAdornment>
								),
							}}
							error={props.data['invalid'] && props.data['invalid']['targetValue'] ? true : false}
							helperText={
								props.data['invalid'] && props.data['invalid']['targetValue']
									? props.data['invalid']['targetValue']
									: ''
							}
						/>
					</Box>
				</Box>
			) : (
				''
			)}
		</div>
	);
};
