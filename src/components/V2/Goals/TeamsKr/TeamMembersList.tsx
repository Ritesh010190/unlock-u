import React, { Fragment, useState, useCallback, useEffect, useRef } from 'react';
import noRecordFound from '../../../../images/search-placeholder.svg';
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
} from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../../config/utils';
import _ from 'lodash';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { SearchUsers } from '../../../Common/SearchUsers';
import GlobalSearch from '../../../Common/GlobalSearch';
import { LinkDeleteIcon, ExternalContributorIcon } from '../../../../config/svg/CommonSvg';
import { useSnackbar } from 'notistack';
import { getLocalStorageItem } from '../../../../services/StorageService';

export const TeamMembersList: React.FC<any> = (props) => {
	const {
		treeNodesData,
		open,
		teamsLoading,
		t,
		completeOrgData,
		selectedValues,
		handleNext,
		handleCancel,
		setSelectedTeamIds,
		selectedTeamIds,
		setIsParentChecked,
		isParentChecked,
		prepareContributorList,
		setCompleteOrgData,
		keyAttribute,
		keyData,
		userAligned,
		disabledNodes,
		setCallOut,
		setAnchorElCallouts,
		initialCallout,
	} = props;
	const { enqueueSnackbar } = useSnackbar();
	const [isParentCheckboxClicked, setIsParentCheckboxClicked] = useState<boolean>(false);
	const [searchTeamUsers, setSearchTeamUsers] = useState<any[]>([]);
	const [externalUser, setExternalUser] = useState<any[]>([]);

	useEffect(() => {
		if (completeOrgData && completeOrgData.length > 0 && completeOrgData[0].children.length > 0) {
			let users: any[] = [];
			let external: any[] = [];
			completeOrgData[0].children.forEach((child: any) => {
				users.push({
					...child,
					designation: child.secondaryText,
				});
				if (child.isExternal === true) {
					external.push(child);
				}
			});
			setExternalUser(external);
			setSearchTeamUsers(users);
			if (selectedTeamIds.length > 0) {
				setIsParentChecked(completeOrgData[0].children.length === selectedTeamIds.length ? true : false);
			} else {
				setIsParentChecked(false);
			}
		}
	}, [completeOrgData]);

	useEffect(() => {
		if (selectedTeamIds !== undefined) {
			setSelectedTeamIds(selectedTeamIds);
			if (
				selectedTeamIds.length > 0 &&
				completeOrgData &&
				completeOrgData.length > 0 &&
				completeOrgData[0].children.length > 0
			) {
				setIsParentChecked(completeOrgData[0].children.length === selectedTeamIds.length ? true : false);
			} else {
				setIsParentChecked(false);
			}
		}
	}, [selectedTeamIds]);

	const parentSelected = (item: any, e: any) => {
		let isChecked: boolean = e.target.checked;
		setIsParentChecked(isChecked);
		let selectedIdsL: any[] = [];
		if (isChecked === true) {
			item.children.forEach((child: any) => {
				selectedIdsL.push(child.id);
			});
		} else {
			item.children.forEach((child: any) => {
				if (child.isAlreadyAligned === true) {
					selectedIdsL.push(child.id);
				}
			});
		}
		setSelectedTeamIds(selectedIdsL);
		setIsParentCheckboxClicked(isChecked);
	};

	const childSelected = (item: any, e: any) => {
		let isChecked: boolean = e.target.checked;
		let selectedList: any[] = Object.assign([], selectedTeamIds);
		const index = selectedList.indexOf(item.id, 0);
		if (isChecked === true && index === -1) {
			selectedList.push(item.id);
		} else if (isChecked === false) {
			if (index > -1) {
				selectedList.splice(index, 1);
			}
		}
		setSelectedTeamIds(selectedList);
		setIsParentChecked(completeOrgData[0].children.length === selectedList.length);

		if (isChecked === false) {
			setIsParentCheckboxClicked(
				completeOrgData[0].children.length > selectedTeamIds.length ? false : isParentCheckboxClicked
			);
		}
	};
	const prepareTreeChild = (orgData: any, childData: any) => {
		return {
			id: orgData.id + '_' + childData.employeeId,
			employeeId: childData.employeeId,
			fullName: childData.firstName + ' ' + childData.lastName,
			firstName: childData.firstName,
			lastName: childData.lastName,
			teamCount: childData.teamCount,
			membersCount: childData.membersCount,
			secondaryText: childData.designation,
			imagePath: childData.imagePath,
			backGroundColorCode: childData.backGroundColorCode,
			colorCode: childData.colorCode,
			canHaveForm: true,
			isParent: false,
			parentID: orgData.organisationId,
			teamId: childData.organisationId,
			startDate: keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate,
			dueDate: keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate,
			isExternal: true,
			teamName: childData.organisationName,
			teambackGroundColorCode: childData.backGroundColorCode,
			teamcolorCode: childData.colorCode,
			startValue: 0,
			targetValue: 0,
		};
	};
	const removeChild = (user: any) => {
		let fullList = Object.assign([], completeOrgData);
		let index = fullList[0].children.findIndex((item: any) => item.id === user.id);
		fullList[0].children.splice(index, 1);
		setCompleteOrgData(fullList);
		let selectedList: any[] = Object.assign([], selectedTeamIds);
		const indexS = selectedList.indexOf(user.id, 0);
		if (indexS > -1) {
			selectedList.splice(indexS, 1);
		}
		setSelectedTeamIds(selectedList);
		setIsParentChecked(completeOrgData[0].children.length === selectedList.length);

		setIsParentCheckboxClicked(
			completeOrgData[0].children.length > selectedTeamIds.length ? false : isParentCheckboxClicked
		);
	};
	const userSelected = async (selectedUser: any) => {
		let user = selectedUser[0];
		let childExists: boolean = false;
		completeOrgData[0].children.forEach((element: any) => {
			if (element.id === completeOrgData[0].id + '_' + user.employeeId) {
				childExists = true;
				user = element;
			}
		});
		if (childExists === false) {
			let isAligned = await userAligned(user);
			if (isAligned === false) {
				user = prepareTreeChild(completeOrgData[0], user);
				let fullList = Object.assign([], completeOrgData);
				fullList[0].children.push(user);
				setCompleteOrgData(fullList);
				childSelected(user, { target: { checked: true } });
			}
		} else if (selectedTeamIds.indexOf(completeOrgData[0].id + '_' + user.employeeId) > 0) {
			enqueueSnackbar(`${user.firstName + ' ' + user.lastName} ${t('alreadyAlign')}`, {
				variant: 'info',
				autoHideDuration: 3000,
			});
		} else {
			let isAligned = await userAligned(user);
			if (isAligned === false) {
				childSelected(user, { target: { checked: true } });
			} else {
			}
		}
		setTimeout(function () {
			let element = document.getElementById('custom-scroll-id-' + user.id);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}, 100);
	};
	//callouts
	const letsAssignContributorTitle: any = useRef();
	useEffect(() => {
		if (
			treeNodesData != null &&
			treeNodesData.length > 0 &&
			getLocalStorageItem('showCallouts') &&
			letsAssignContributorTitle
		) {
			setTimeout(() => {
				setAnchorElCallouts && setAnchorElCallouts(letsAssignContributorTitle.current);
				setCallOut &&
					setCallOut({
						open: true,
						timer: '',
						text: `${t('letsAssignContributorGuidedText')}`,
						placement: 'left-start',
						classname: 'middle-md-10',
						currentCallout: '',
						prev: false,
						next: false,
						done: true,
					});
			}, 800);
		} else {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut &&
				setCallOut({
					open: false,
					timer: 0,
					text: '',
					placement: '',
					classname: '',
				});
		}
	}, [treeNodesData]);
	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('letsAssignContributor')}
				children={
					<Box className='okr-drawer-content'>
						<Box className='assign-contributor-panel' {...({ ref: letsAssignContributorTitle } as any)}>
							{treeNodesData != null && treeNodesData.length > 0 ? (
								<Fragment>
									<ListItem className='teams-kr-tag' id={`custom-scroll-id-${treeNodesData[0].id}`}>
										<ListItemText>
											<UserInfo userInfo={treeNodesData[0]} chartProps={props} />
										</ListItemText>
									</ListItem>
									<Box className='contributor-search'>
										<GlobalSearch
											{...props}
											module={'myGoal'}
											onSelectedUser={userSelected}
											fetchCycleUsers={true}
											placeHolderText={t('SearchTeamMembers')}
										/>
										{/*<SearchUsers
											module={'myGoal'}
											{...props}
											onSelectedUser={() => {}}
											onInputChange={() => {}}
											showTeamsUsersOnly={true}
											linkObjectiveData={searchTeamUsers}
											linkSelectedOwner={userSelected}
											placeHolderText={t('SearchTeamMembers')}
										/>*/}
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
																			: completeOrgData && completeOrgData[0].children.length > selectedTeamIds.length
																			? true
																			: false
																	}
																/>
															</ListItemIcon>
															<ListItemText className='teams-select-all'>Select All</ListItemText>
														</ListItem>
														<Collapse in={open} timeout='auto' unmountOnExit className='assigned-team-members'>
															<List component='div' disablePadding>
																{item.children.map((child: any) =>
																	child.isExternal === true ? (
																		<></>
																	) : (
																		<ListItem
																			id={`custom-scroll-id-${child.id}`}
																			button
																			className={`${child.isAlreadyAligned === true ? 'already-aligned-child' : ''}`}
																		>
																			<ListItemIcon>
																				<Checkbox
																					inputProps={{ 'aria-label': 'uncontrolled-checkbox' }}
																					checked={selectedTeamIds.indexOf(child.id) !== -1}
																					onChange={(e) => {
																						childSelected(child, e);
																					}}
																					disabled={child.isAlreadyAligned === true ? true : false}
																				/>
																			</ListItemIcon>
																			<ListItemText>
																				<UserInfo userInfo={child} chartProps={props} />
																			</ListItemText>
																		</ListItem>
																	)
																)}
																{externalUser.length > 0 && (
																	<span className='external-user'>
																		<ExternalContributorIcon /> {t('externalContributor')}
																	</span>
																)}
																{externalUser.map((child: any) =>
																	child.isExternal === true ? (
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
																				<Box
																					className='search-user-close-icon'
																					onClick={(e) => {
																						removeChild(child);
																					}}
																				>
																					<LinkDeleteIcon />
																				</Box>
																			</ListItemText>
																		</ListItem>
																	) : (
																		<></>
																	)
																)}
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
					</Box>
				}
				moreButton={false}
				handleDrawerClose={handleCancel}
				handleSaveClick={(event: any) => {
					if (completeOrgData && completeOrgData.length > 0 && completeOrgData[0].children.length > 0) {
						if (isParentChecked === true) {
							handleNext(3);
						} else {
							handleNext(1);
						}
					}
				}}
				handleCancelClick={handleCancel}
				hideDefaultButton={false}
				isSaveButtonDisabled={
					!(
						completeOrgData &&
						completeOrgData.length > 0 &&
						selectedTeamIds.length > 0 &&
						!(disabledNodes.length !== 0 && selectedTeamIds.length === disabledNodes.length)
					)
				}
				saveButtonText={'Next'}
				showBackButton={false}
				drawerClassName={'okr-right-panel kr-sub-panel'}
				hideCloseIcon={true}
			/>
		</Fragment>
	);
};

export const UserInfo = (props: any) => {
	let kr = props.userInfo;
	return (
		<Box className='assigned-team-info'>
			<Box className='MuiListItemAvatar-root team-avatar'>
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
