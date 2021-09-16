import React, { Fragment, useState, useCallback, useEffect } from 'react';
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
	} = props;
	const [isParentCheckboxClicked, setIsParentCheckboxClicked] = useState<boolean>(false);
	const [searchTeamUsers, setSearchTeamUsers] = useState<any[]>([]);

	useEffect(() => {
		if (completeOrgData && completeOrgData.length > 0 && completeOrgData[0].children.length > 0) {
			let users: any[] = [];
			completeOrgData[0].children.forEach((child: any) => {
				users.push({
					...child,
					designation: child.secondaryText,
				});
			});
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

	const userSelected = (user: any) => {
		//childSelected(user, {target:{checked:true}})
		setTimeout(function () {
			let element = document.getElementById('custom-scroll-id-' + user.id);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}, 100);
	};

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('letsAssignContributor')}
				children={
					<Box className='okr-drawer-content'>
						<Box className='assign-contributor-panel'>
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
																			: completeOrgData && completeOrgData[0].children.length > selectedTeamIds.length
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
				isSaveButtonDisabled={!(completeOrgData && completeOrgData.length > 0 && selectedTeamIds.length > 0)}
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
