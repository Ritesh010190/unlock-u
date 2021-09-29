import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormLabel, ButtonGroup, Typography } from '@material-ui/core';
import { OKRButton } from '../OKRButton';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, EditIcon } from '../../../config/svg/CommonSvg';
import { getCurrencyIcon, getFullName, getUserDetails } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { TeamsOkr } from '../../V2/Goals/TeamsOkr';
import { SearchUserPopover } from '../../V2/Goals/SearchUserPopover';
import { AddEditContributorDetail } from '../../V2/Goals/TeamsKr/AddEditContributorDetail';
import { ManageContributorList } from '../../V2/Goals/TeamsKr/ManageContributorList';
import { getLocalStorageItem } from '../../../services/StorageService';
import { useSnackbar } from 'notistack';
import { TeamSelection } from './TeamSelection';
import { TeamsKr } from '../../V2/Goals/TeamsKr/TeamsKr';
import { UserAvatarGroup } from '../UserAvatarGroup';
import AlertDialog from '../Dialog';

export const ContributorSelection: React.FC<any> = (props) => {
	const { 
		keyData, 
		kr, 
		okr, 
		currentGoalId, 
		setCurrentGoalId, 
		contributors, 
		setContributors, 
		selectedTeams, 
		setSelectedTeams, 
		okrMasterData, 
		selectedMetric,
		durationCycleDetail, 
	} = props;
	console.log(kr, okr, selectedMetric, contributors)
	const { t } = useTranslation();
	const loggedInUserDetail = getUserDetails();
	const { enqueueSnackbar } = useSnackbar();

	const contributorObject = {
		employeeId: Enums.ZERO,
		designation: '',
		firstName: '',
		lastName: '',
		fullName: '',
		imagePath: '',
		krStatusId: Enums.ONE,
		krStatusName: 'Pending',
		assignmentTypeId: Enums.ONE,
		goalStatusId: Enums.TWO,
		keyResult: keyData?.keyDescription || '',
		score: Enums.ZERO,
		startDate: keyData.startDate,
		dueDate: keyData.dueDate,
		startValue: Enums.ZERO,
		targetValue: Enums.ZERO,
		krAssignerMessage: '',
		metricName: '',
		currencyName: '',
		objectiveName: okr?.objectiveName,
		cycleId: getLocalStorageItem('currentCycleId') || 0,
		year: '',
	};
	const [teamsLoading, setTeamsLoading] = useState<boolean>(true);
	const [teamDetails, setTeamDetails] = useState<any>(null);
	const [selectedValues, setSelectedValues] = React.useState<string[]>([]);
	const [completeOrgData, setCompleteOrgData] = React.useState<any>([]);
	const [treeNodesData, setTreeNodesData] = React.useState<any[] | null>(null);

	const [addContributorOpen, setAddContributorOpen] = useState<boolean>(false);
	const [addContributorAnchorEl, setAddContributorAnchorEl] = useState<HTMLElement | null>(null);
	const [showTeamsOkr, setShowTeamsOkr] = useState<boolean>(false);

	const [hideDefaultButton, setHideDefaultButton] = useState<boolean>(false);
	const [isListEnabled, setIsListEnabled] = useState<boolean>(false);
	const [selectedContributorDetails, setSelectedContributorDetails] = useState<any>(contributorObject);
	const [isButtonDisable, setIsButtonDisable] = useState<boolean>(false);


	const staticModalProps = {
		open: false,
		type: '',
		message: '',
		module: '',
		event: null,
		data: { metricId: '', type: '', date: '' },
	};
	const [modalProps, setModalProps] = useState(staticModalProps);


	const onHandleAddUserClick = (event: any) => {
		if (currentGoalId === 2) {
			setAddContributorAnchorEl(addContributorAnchorEl ? null : event.currentTarget);
			setAddContributorOpen(true);
		} else {
			if(selectedTeams.length > 0){
				setShowTeamsOkr(true);
				callTreeNodes({}, '');
			}
		}
	};
	const onSelectedUser = (selected: any) => {
		setAddContributorAnchorEl(null);
		setAddContributorOpen(false);
		if (Boolean(selected) && selected.length) {
			const selectedUser = selected[0];
			setAddContributorAnchorEl(null);
			setAddContributorOpen(false);
			setHideDefaultButton(true);
			setIsButtonDisable(false);
			setIsListEnabled(false);
		}
	}
	const getTeamData = () => {
		if (currentGoalId === 1 && selectedTeams.length>0) {
			return {...selectedTeams[0], teamName:selectedTeams[0].fullname};
		}
		return '';
	}
	const onHandleCancelClick = (_event: any) => {
		setHideDefaultButton(false);
		setIsButtonDisable(false);
		setSelectedContributorDetails(contributorObject);
	};

	const onSaveContributorDetailClick = (_event: any, contributorDetail: any) => {
		console.log('sdsdasdadasdas',contributorDetail, selectedContributorDetails)
		if (Boolean(selectedContributorDetails)) {
			const isExist =
			contributors && contributors.length
					? contributors.find((item: any) => item.employeeId === contributorDetail.employeeId)
					: null;
			const updateContributors =
			contributors && contributors.length
					? isExist
						? contributors.map((item: any) => {
								if (isExist && item.employeeId === contributorDetail.employeeId) {
									item = contributorDetail;
								}
								return item;
						  })
						: [...contributors, contributorDetail]
					: [...contributors, contributorDetail];
			setContributors(updateContributors);
			setHideDefaultButton(false);
			setIsButtonDisable(false);
			contributorObject.objectiveName = selectedContributorDetails.objectiveName;
			setSelectedContributorDetails(contributorObject);
		}
	}

	const onDeleteContributor = (event: any, contributor: any, type: String) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 'Delete') {
			setModalProps({
				open: true,
				type: 'DeleteKRContributor',
				message: t('deleteKRContributor'),
				module: 'user',
				event,
				data: contributor,
			});
		} else if (type === 'Edit') {
			if (currentGoalId === 2) {
				setSelectedContributorDetails({ ...contributor });
				setAddContributorAnchorEl(null);
				setAddContributorOpen(false);
				setHideDefaultButton(true);
				setIsButtonDisable(true);
				setIsListEnabled((prev) => !prev);
			} else {
				setSelectedContributorDetails({ ...contributor });
				setIsListEnabled((prev) => !prev);
				callTreeNodes(event, contributor.employeeId);
			}
		}
	};
	const callTreeNodes = (event: any, scrollerId = '') => {
		getUserTeamsData(event, scrollerId);
	};
	const scrollTo = (e: any) => {
		setTimeout(function () {
			let element = document.getElementById(e);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}, 100);
	};

	const getUserTeamsData = async (event: any, scrollerId = '') => {
		scrollTo('custom-scroll');
		let teamId = selectedTeams.length > 0 ? selectedTeams[0].teamId : 0;
		if (completeOrgData.length === 0 && teamId !== 0) {
			const apiRes = await props.getOwnerTeamsData('?teamId=' + teamId);
			//setTreeNodesData(null);
			if (apiRes && apiRes.status === Enums.STATUS_SUCCESS) {
				setTeamsLoading(false);
				setTeamDetails(apiRes?.data?.entity || []);
				prepareTeamData(apiRes?.data?.entity || []);
				scrollTo('custom-scroll');
			}
		} else {
			prepareTeamData(teamDetails);
			setTeamsLoading(false);
			scrollTo('custom-scroll');
		}
		if (scrollerId !== '') {
			scrollTo('custom-scroll-id-' + teamId + '_' + scrollerId);
		}
	};


	const prepareTeamData = (data: any) => {
		let completeOrgData: any = [];
		let selValParent: string[] = [];
		let selValChild: string[] = [];
		let selVal: string[] = [];
		let nodesData: any = {};
		let parentCounter: any = {};
		let contributor = contributors;
		if (contributors.length > 0) {
			selectedContributorDetails.krAssignerMessage = contributor[0].krAssignerMessage;
		}

		contributor.forEach((contributor: any) => {
			if (contributor.isTeamSelected === true) {
				selValParent.push(contributor.teamId);
			} else {
				selVal.push(contributor.teamId + '_' + contributor.employeeId);
				selValChild.push(contributor.teamId + '_' + contributor.employeeId);
				nodesData[contributor.teamId + '_' + contributor.employeeId] = contributor;
			}
		});
		let startDate = keyData.startDate;
		data = [data];
		let ownerId = keyData.owner;
		let tCount = 0;
		data.forEach((orgData: any) => {
			let teamObj = {
				id: orgData.organisationId,
				fullName: orgData.organisationName,
				membersCount: orgData.membersCount,
				backGroundColorCode: orgData.backGroundColorCode,
				colorCode: orgData.colorCode,
				canHaveForm: true,
				children: [
					{
						id: '',
						fullName: '',
					},
				],
				isParent: true,
				secondaryText: orgData.parentName,
				imagePath: orgData.imagePath,
				isChecked: false,
				hasForm:
					selValParent.indexOf(orgData.organisationId) !== -1 ||
					(parentCounter[orgData.organisationId] &&
						parentCounter[orgData.organisationId] === orgData.teamEmployees.length),
				expanded: false,
				startDate: startDate,
				dueDate: keyData.dueDate,
				startValue: 0,
				targetValue: 0,
				//startValue: keyAttribute.startValue ? keyAttribute.startValue : keyData.startValue,
				//targetValue: keyAttribute.targetValue ? keyAttribute.targetValue : keyData.targetValue,
			};
			if (nodesData[orgData.organisationId]) {
				teamObj = Object.assign(teamObj, {
					dueDate: nodesData[orgData.organisationId]['dueDate'],
					startValue: nodesData[orgData.organisationId]['startValue'],
					startDate: nodesData[orgData.organisationId]['startDate'],
					targetValue: nodesData[orgData.organisationId]['targetValue'],
				});
			}
			let orgEmpData = orgData.teamEmployees;
			let childrenData: any[] = [];
			orgEmpData?.forEach((childData: any) => {
				if (ownerId !== childData.employeeId) {
					let childKey = orgData.organisationId + '_' + childData.employeeId;
					let isExists = selValChild.indexOf(childKey) !== -1;
					let parentExists = false;
					if (
						selValParent.indexOf(orgData.organisationId) !== -1 ||
						(parentCounter[orgData.organisationId] &&
							parentCounter[orgData.organisationId] === orgData.teamEmployees.length)
					) {
						//parentExists = true;
					}
					let childObj = {
						id: orgData.organisationId + '_' + childData.employeeId,
						isChecked: isExists || parentExists,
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
						hasForm: isExists,
						teamId: orgData.organisationId,
						startDate: startDate,
						dueDate: keyData.dueDate,
					};
					if (isExists === true) {
						teamObj.expanded = true;
					}
					if (nodesData[childKey]) {
						childObj = Object.assign(childObj, {
							dueDate: nodesData[childKey]['dueDate'],
							startValue: nodesData[childKey]['startValue'],
							startDate: nodesData[childKey]['startDate'],
							targetValue: nodesData[childKey]['targetValue'],
						});
						teamObj.expanded = true;
					} else {
						childObj = Object.assign(childObj, {
							dueDate: teamObj['dueDate'],
							startValue: teamObj['startValue'],
							startDate: teamObj['startDate'],
							targetValue: teamObj['targetValue'],
						});
					}
					childrenData.push(childObj);
					tCount++;
				}
			});
			teamObj.membersCount = tCount;
			teamObj.children = childrenData;
			completeOrgData.push(teamObj);
		});
		setTreeNodesData(completeOrgData);
		setCompleteOrgData(completeOrgData);
		setSelectedValues(selVal);
	};

	
	const onHandleShowAllContributors = (_event: any) => {
		setIsButtonDisable(false);
		setHideDefaultButton(false);
		setIsListEnabled((prev) => !prev);
	};

	const onSaveTeamContributorsDetailClick = (
		_event: any,
		contributorDetail: any,
		selectedTeams: any,
		isParent: boolean
	) => {
		let updateContributors: any = [];
		selectedTeams.forEach((selectedTeam: any) => {
			if (
				selectedContributorDetails &&
				selectedContributorDetails.krAssignerMessage &&
				selectedContributorDetails.krAssignerMessage != ''
			) {
				setSelectedContributorDetails({
					...selectedContributorDetails,
					krAssignerMessage: contributorDetail.krAssignerMessage,
				});
			}
			let idVal = selectedTeam.id;
			if (!selectedTeam.isParent) {
				idVal = selectedTeam.id.split('_')[1];
			}
			let existingContributor = [];
			if (!selectedTeam.isParent) {
				existingContributor = contributors.filter((contri: any) => contri.employeeId == idVal);
			}
			let contData = {
				employeeId: selectedTeam.isParent ? 0 : idVal,
				assignmentTypeId: 2,
				objectiveName: contributorDetail.objectiveName,
				fullName: selectedTeam.fullName,
				firstName: selectedTeam.firstName,
				lastName: selectedTeam.lastName,
				designation: selectedTeam.secondaryText,
				keyResult: contributorDetail.keyResult,
				krStatusId: existingContributor.length > 0 ? existingContributor[0].krStatusId : Enums.ONE,
				krStatusName: existingContributor.length > 0 ? existingContributor[0].krStatusName : 'Pending',
				score: 0,
				startDate: isParent === true ? contributorDetail.startDate : selectedTeam.startDate,
				dueDate: isParent === true ? contributorDetail.dueDate : selectedTeam.dueDate,
				startValue: isParent === true ? contributorDetail.startValue : selectedTeam.startValue,
				targetValue: isParent === true ? contributorDetail.targetValue : selectedTeam.targetValue,
				krAssignerMessage: contributorDetail.krAssignerMessage,
				imagePath: selectedTeam.imagePath,
				goalStatusId: 2,
				cycleId: getLocalStorageItem('currentCycleId') || 0,
				year: okr.year,
				teamId: selectedTeam.isParent ? selectedTeam.id : selectedTeam.parentID,
				isTeamSelected: selectedTeam.isParent ? true : false,
				selectedMetric: selectedMetric,
			};
			contData.startValue = contData.startValue === '' ? 0 : contData.startValue;
			contData.targetValue = contData.targetValue === '' ? 0 : contData.targetValue;
			updateContributors.push(contData);
		});
		console.log('updateContributors', updateContributors)
		setContributors(updateContributors);
		setShowTeamsOkr(false);
		setIsButtonDisable(false);
	};

	
	const handleCloseModal = (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'DeleteKRContributor') {
				deleteContributorFromKR(modalProps.data);
			}
		}
		setModalProps(staticModalProps);
	};
	const deleteContributorFromKR = async (
		contributor: any,
		updateContributor: boolean = true,
		showMessage: boolean = true
	) => {
		const { isAddedNew, employeeId, goalId } = contributor;
		if (updateContributor) {
			const updatedContributorDetails =
				contributors && contributors.length
					? contributors.filter((item: any) => item.employeeId !== employeeId)
					: [];
			setContributors(updatedContributorDetails);
			if (updatedContributorDetails.length === 0) {
				setIsListEnabled(false);
			}
		}
	};

	return (
		<Box className='accept-section-assignment okr-assign-btn-grp kr-assign-contributor-attr kr-assign-contributor'>
			<Box className='assign-contributor-label'>
				<Box display='flex' alignItems='center'>
					{
						contributors && contributors.length > 0 ? (
							<FormLabel component='legend'>{t('contributorsLabel')}</FormLabel>
						) : (
							<Fragment>
								<OKRButton
									className={`add-btn2`}
									icon={<AddIconSvg />}
									color='primary'
									handleClick={onHandleAddUserClick}
									disabled={false}
								/>
								<FormLabel component='legend' className='label-contributor-add'>{t('contributorsLabel')}</FormLabel>
							</Fragment>
						)
					}
				</Box>
				<Box>
					{contributors && contributors.length > 0 ? (
						<OKRButton
							className={`manage-contri-btn ${
								addContributorOpen === true || showTeamsOkr === true ? 'no-pointer' : ''
							}`}
							disabled={hideDefaultButton}
							icon={<EditIcon />}
							text={t('manageContributor')}
							handleClick={onHandleShowAllContributors}
						/>
					) : (
						<OKRButton
							className={`manage-contri-btn disabled ${
								addContributorOpen === true || showTeamsOkr === true ? 'no-pointer' : ''
							}`}
							disabled={hideDefaultButton}
							icon={<EditIcon />}
							text={t('manageContributor')}
						/>
					)}
				</Box>
				</Box>
				{contributors && contributors.length ? (
					<Box className='add-more-contri'>
						<Box className='kr-attribute-avatar-list'>
							<UserAvatarGroup
								contributorDetails={contributors}
								handleAddUserClick={onHandleAddUserClick}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								isButtonDisable={hideDefaultButton || isButtonDisable}
								isOnHoverVisible={true}
								contributorDetailsType={true}
								showEditHeader={true}
								hideScore={true}
								hideLinks={true}
								doNotAllowUserSelection={true}
								teamDetails={getTeamData()}
								showTeamDetails={getTeamData() !== ''}
								onEditHeaderclick={() => {
									setIsListEnabled(true);
								}}
							/>
						</Box>
						<OKRButton
							className={`add-btn2 ${
								addContributorOpen === true || showTeamsOkr === true ? 'no-pointer' : ''
							}`}
							icon={<AddIconSvg />}
							color='primary'
							title={t('AddMoreContributors')}
							handleClick={onHandleAddUserClick}
							disabled={false}
						/>
					</Box>
				) : (
					getTeamData() != '' && (
						<Box className='kr-no-contributors-text'>
							<Typography>{t('ifNoContributors')}</Typography>
						</Box>
					)
				)}

				{
					addContributorOpen ? (
						<SearchUserPopover
							{...props}
							addContributorAnchorEl={addContributorAnchorEl}
							addContributorOpen={addContributorOpen}
							setAddContributorOpen={setAddContributorOpen}
							setAddContributorAnchorEl={setAddContributorAnchorEl}
							isCustomStyle={false}
							onSelectedUser={onSelectedUser}
							handleSearchUserInputChange={() => { }}
						/>
					) : (<></>)
				}

				{hideDefaultButton ? (
					<AddEditContributorDetail
						{...props}
						t={props.t}
						type={2}
						keyData={keyData}
						keyAttribute={{}}
						durationCycleDetail={durationCycleDetail}
						objectiveStartDate={okr?.startDate}
						objectiveEndDate={okr?.endDate}
						setKRContributorDetailDashboard={() => { }}
						selectedContributorDetails={selectedContributorDetails}
						onHandleCancelClick={onHandleCancelClick}
						onSaveContributorDetailClick={onSaveContributorDetailClick}
						getCurrencyIcon={getCurrencyIcon}
						hideBackButton={true}
						handleCancel={onHandleCancelClick}
					/>
				) : (
					<></>
				)}
				{isListEnabled && (
					<ManageContributorList
						{...props}
						contributorDetails={contributors}
						keyAttribute={{}}
						keyData={keyData}
						objectiveStartDate={okr?.startDate}
						objectiveEndDate={okr?.endDate}
						getCurrencyIcon={getCurrencyIcon}
						onDeleteContributor={onDeleteContributor}
						t={props.t}
						teamData={getTeamData()}
						goalTypeId={currentGoalId}
						goalDetail={{okr:okr, kr:kr}}
						open={isListEnabled}
						setOpen={setIsListEnabled}
						durationCycleDetail={durationCycleDetail}
						selectedContributorDetails={selectedContributorDetails}
						setContributorDetails={setContributors}
						updateKeyAttrDetail={() => { }}
						setIsContributorUpdated={() => { }}
					/>
				)}

				<TeamsKr
					{...props}
					selectedValues={selectedValues}
					setSelectedValues={setSelectedValues}
					treeNodesData={treeNodesData}
					setTreeNodesData={setTreeNodesData}
					open={showTeamsOkr}
					setOpen={setShowTeamsOkr}
					teamsLoading={teamsLoading}
					t={t}
					selectedContributorDetails={selectedContributorDetails}
					keyAttribute={keyData}
					okrMasterData={okrMasterData}
					onSaveTeamContributorsDetailClick={onSaveTeamContributorsDetailClick}
					getCurrencyIcon={getCurrencyIcon}
					selectedMetricDetail={selectedMetric}
					keyData={keyData}
					completeOrgData={completeOrgData}
					deleteContributor={() => {}}
					contributorDetails={contributors}
					type={2}
					durationCycleDetail={durationCycleDetail}
					objectiveStartDate={keyData.startDate}
					objectiveEndDate={keyData.endDate}
					onHandleCancelClick={onHandleCancelClick}
					onSaveContributorDetailClick={onSaveContributorDetailClick}
				/>

				{modalProps.open && (
					<AlertDialog
						module={modalProps.module ? modalProps.module : 'user'}
						message={modalProps.message}
						handleCloseModal={handleCloseModal}
						modalOpen={modalProps.open}
						isCancel={false}
					/>
				)}
			</Box>
	);
};
