import React, { Fragment, useState, useCallback, useEffect } from 'react';
import { Avatar, Box, Typography, ListItemText } from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../../config/utils';
import { TeamContributorDetail } from './TeamContributorDetail';
import { ContributorList } from './ContributorList';
import { TeamMembersList } from './TeamMembersList';
import { AddEditContributorDetail } from './AddEditContributorDetail';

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
		selectedValues,
		selectedMetricDetail,
		getCurrencyIcon,
		type,
		durationCycleDetail,
		objectiveStartDate,
		objectiveEndDate,
		keyData,
	} = props;
	const [modalProps, setModalProps] = useState<any>({
		open: false,
		data: null,
		message: '',
	});
	const [selectedTeamIds, setSelectedTeamIds] = useState<any[]>([]);
	const [currentScreen, setCurrentScreen] = useState<number>(0);
	const [selectedUsersData, setSelectedUsersData] = useState<any[]>([]);
	const [isParentChecked, setIsParentChecked] = useState<boolean>(false);
	const [teamDetails, setTeamDetails] = useState<any>({});
	const [contributorObj, setContributorObj] = useState<any>(selectedContributorDetails);

	useEffect(() => {
		if (completeOrgData && completeOrgData.length > 0 && completeOrgData[0].children.length > 0) {
			console.log(completeOrgData);
			setTeamDetails(completeOrgData[0]);
		}
	}, [completeOrgData]);

	useEffect(() => {
		setSelectedTeamIds(selectedValues);
	}, [selectedValues]);

	const handleClose = () => {
		setOpen(false);
		setCurrentScreen(0);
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
			onSaveTeamContributorsDetailClick(modalProps.data.event, modalProps.data.krContributorDetail, selectedTeamsData, isParentChecked=== true);
			setCurrentScreen(0);
		} else {
			setModalProps({
				...modalProps,
				open: false,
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
			onSaveTeamContributorsDetailClick(event, krContributorDetail, selectedTeamsData, isParentChecked=== true);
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

	const handleNext = async (screenNumber: number) => {
		if (screenNumber === 1) {
			prepareContributorList();
		} else if (screenNumber === 3) {
			setContributorObj({
				...contributorObj,
				isAddedNew:true,
				goalTypeId:1,
				assignmentTypeId:2,
				startDate: teamDetails.children[0].startDate,
				dueDate:  teamDetails.children[0].dueDate,
				startValue: teamDetails.children[0].startValue,
				targetValue:  teamDetails.children[0].targetValue
			})
			selectedContributorDetails.isAddedNew = true
		}
		setCurrentScreen(screenNumber);
	};

	return (
		<Fragment>
			{open ? (
				<Box
					className={
						keyAttribute && !keyAttribute.goalKeyId ? 'createdPopover' : 'contributor-details-popover teams-section-kr'
					}
				>
					{currentScreen === 3 ? (
						<AddEditContributorDetail
							{...props}
							t={t}
							type={2}
							keyData={keyData}
							keyAttribute={keyAttribute}
							durationCycleDetail={durationCycleDetail}
							objectiveStartDate={objectiveStartDate}
							objectiveEndDate={objectiveEndDate}
							selectedContributorDetails={contributorObj}
							onHandleCancelClick={() => {}}
							onSaveContributorDetailClick={onSaveContributorDetailClick}
							getCurrencyIcon={getCurrencyIcon}
							handleBack={handleBack}
						/>
					) : currentScreen === 2 ? (
						<TeamContributorDetail
							{...props}
							t={t}
							selectedContributorDetails={selectedContributorDetails}
							keyAttribute={keyAttribute}
							okrMasterData={okrMasterData}
							onHandleCancelClick={handleCancel}
							handleBack={handleBack}
							onSaveContributorDetailClick={onSaveContributorDetailClick}
							modalProps={modalProps}
							handleCloseModal={handleCloseModal}
						/>
					) : currentScreen === 1 ? (
						<ContributorList
							{...props}
							handleBack={handleBack}
							handleNext={handleNext}
							handleCancel={handleCancel}
							contributorList={selectedUsersData}
							teamDetails={teamDetails}
						/>
					) : (
						<TeamMembersList
							{...props}
							handleBack={handleBack}
							handleNext={handleNext}
							handleCancel={handleCancel}
							setSelectedTeamIds={setSelectedTeamIds}
							selectedTeamIds={selectedTeamIds}
							isParentChecked={isParentChecked}
							setIsParentChecked={setIsParentChecked}
							prepareContributorList={prepareContributorList}
						/>
					)}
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
