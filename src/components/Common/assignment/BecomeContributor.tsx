import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormLabel, ButtonGroup } from '@material-ui/core';
import { TeamSelection } from './TeamSelection';
import { AssignContributors } from './AssignContributors';
import { AddContributorDetail } from '../../V2/Goals/KeyResult/AddContributorDetail';
import { OKRButton } from '../OKRButton';
import moment from 'moment';
import { Enums } from '../../../config/enums';
import { AssignmentSelection } from './AssignmentSelection';
import { UserAvatar } from '../UserAvatar';

export const BecomeContributor: React.FC<any> = (props) => {
	const {
		becomeAContributor,
		myGoalList,
		//krContributorDetailDashboard,
		//setKRContributorDetailDashboard,
		krAttrDateError,
		handleAddContributor,
		onSaveContributorDetailClick,
		onSaveBecomeContributorClick,
		getCurrencyIcon,
		selectedContributorDetails,
		objectiveKRDetails,
		setAssignmentTypeId,
		t,
		setKRAttrDateError,
		defaultKRDateError,
		okrMasterData,
		durationCycleDetail,
		type,
	} = props;
	const [krContributorDetailDashboard, setKRContributorDetailDashboard] = useState<any>(selectedContributorDetails);
	const [parentData, setParentData] = useState<any>({});
	useEffect(() => {
		const objectiveData =
			objectiveKRDetails && objectiveKRDetails.okrDetails
				? objectiveKRDetails.okrDetails
				: objectiveKRDetails.krDetails;
		const myObj =
			objectiveKRDetails && objectiveKRDetails.okrDetails
				? {
						objectiveName: objectiveData?.objectiveName || '',
						goalObjectiveId: objectiveData?.goalObjectiveId,
						goalTypeId: objectiveData.goalTypeId,
				  }
				: {};
		setKRContributorDetailDashboard({ ...krContributorDetailDashboard, ...myObj });
		let contributorsList =
			objectiveKRDetails &&
			objectiveKRDetails.krDetails &&
			objectiveKRDetails.krDetails.contributors &&
			objectiveKRDetails.krDetails.contributors.length
				? objectiveKRDetails.krDetails.contributors
						.slice(0, 1)
						.filter((items: any) => items.goalStatusId === Enums.KR_STATUS_ACCEPTED)
				: [];
		if (contributorsList.length > 0) {
			setParentData(contributorsList[0]);
		}
	}, []);

	const validateAddContributorForm = (formData: any) => {
		if (formData.assignmentTypeId === Enums.TWO) {
			if (!formData.objectiveName) {
				setKRAttrDateError({
					error: t('objectiveNameError'),
					helperText: t('objectiveNameError'),
					type: 'objectiveName',
				});
				return false;
			} else if (formData.objectiveName.trim() === '') {
				setKRAttrDateError({
					error: t('objectiveNameError'),
					helperText: t('objectiveNameError'),
					type: 'objectiveName',
				});
				return false;
			}
		}
		if (!formData.keyResult) {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		} else if (formData.keyResult.trim() === '') {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		}
		if (formData.metricName !== '' && formData.metricName !== 'Boolean' && formData.metricName !== 'NoUnits') {
			if (formData.startValue === formData.targetValue) {
				setKRAttrDateError({
					error: t('startCurrentSameError'),
					helperText: t('startCurrentSameError'),
					type: 'targetValue',
				});
				return false;
			}
		}
		if (formData.GoalTypeId && formData.GoalTypeId !== 0 && formData.GoalTypeId === 1 && !formData.TeamId) {
			setKRAttrDateError({
				error: t('errorTeamRequired'),
				helperText: t('errorTeamRequired'),
				type: 'assignment_error',
			});
			return false;
		}
		return true;
	};

	const goalTypeId = () => {
		let okrData =
			objectiveKRDetails && objectiveKRDetails.okrDetails
				? objectiveKRDetails.okrDetails
				: objectiveKRDetails.krDetails;
		return okrData.goalTypeId;
	};

	const updateData = (data: any) => {
		let teamId = 0;
		if (data.selectedTeams && data.selectedTeams.length > 0) {
			teamId = data.selectedTeams[0].id;
		}
		setKRAttrDateError({
			error: '',
			helperText: '',
			type: '',
		});
		setKRContributorDetailDashboard({
			...krContributorDetailDashboard,
			GoalTypeId: data.currentGoalId,
			IsSelf: data.currentGoalId === 2,
			TeamId: teamId,
			Contributors: data.contributors ? data.contributors : [],
		});
	};

	return (
		<Box className='kr-accept-contributor-attr become-contributor-assignment'>
			<Box className='okr-drawer-content'>
				{becomeAContributor && goalTypeId() === Enums.ONE && (
					<UserAvatar userDetails={parentData} showParentTag={true} t={t} />
				)}
				<AddContributorDetail
					{...props}
					type={type}
					goalList={myGoalList}
					krContributorDetailDashboard={krContributorDetailDashboard}
					setKRContributorDetailDashboard={setKRContributorDetailDashboard}
					defaultKRDashboardDateError={krAttrDateError}
					onHandleCancelClick={(event: any) => handleAddContributor(event, 'close')}
					onSaveContributorDetailClick={onSaveContributorDetailClick}
					onSaveBecomeContributorClick={onSaveBecomeContributorClick}
					selectedContributorDetails={selectedContributorDetails}
					getCurrencyIcon={getCurrencyIcon}
					objectiveDetail={objectiveKRDetails.okrDetails}
					setAssignmentTypeId={setAssignmentTypeId}
					keyAttribute={
						objectiveKRDetails && objectiveKRDetails.krDetails
							? objectiveKRDetails.krDetails
							: objectiveKRDetails.okrDetails
					}
					keyData={
						objectiveKRDetails && objectiveKRDetails.krDetails
							? objectiveKRDetails.krDetails
							: objectiveKRDetails.okrDetails
					}
				/>
				{becomeAContributor && goalTypeId() === Enums.ONE && (
					<AssignmentSelection
						{...props}
						keyData={
							objectiveKRDetails && objectiveKRDetails.krDetails
								? objectiveKRDetails.krDetails
								: objectiveKRDetails.okrDetails
						}
						kr={
							objectiveKRDetails && objectiveKRDetails.krDetails
								? objectiveKRDetails.krDetails
								: objectiveKRDetails.okrDetails
						}
						okr={
							objectiveKRDetails && objectiveKRDetails.okrDetails
								? objectiveKRDetails.okrDetails
								: objectiveKRDetails.krDetails
						}
						okrMasterData={okrMasterData}
						durationCycleDetail={durationCycleDetail}
						krAttrDateError={krAttrDateError}
						updateData={updateData}
						currentUser={props.currentUser}
					/>
				)}
			</Box>
			{!becomeAContributor ? (
				<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
					<OKRButton
						className='button-blue-text'
						text={t('cancelBtn')}
						handleClick={(event: any) => handleAddContributor(event, 'close')}
					/>
					<OKRButton
						disabled={false}
						className='button-blue-filled'
						text={t('send')}
						handleClick={(event: any) => {
							const datesDifferenceInDays = moment(
								new Date(krContributorDetailDashboard.startDate || new Date())
							).isAfter(new Date(krContributorDetailDashboard.dueDate || new Date()), 'days');
							if (Boolean(datesDifferenceInDays)) {
								setKRAttrDateError({
									error: t('startDateDueDateError'),
									helperText: t('startDateDueDateError'),
									type: 'Date',
								});
							} else {
								if (validateAddContributorForm(krContributorDetailDashboard)) {
									setKRAttrDateError(defaultKRDateError);
									onSaveContributorDetailClick && onSaveContributorDetailClick(event, krContributorDetailDashboard);
								}
							}
						}}
					/>
				</Box>
			) : (
				<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
					<OKRButton
						className='button-blue-text'
						text={t('cancelBtn')}
						handleClick={(event: any) => handleAddContributor(event, 'close')}
					/>
					<OKRButton
						disabled={false}
						className='button-blue-filled'
						text={t('saveBtn')}
						handleClick={(event: any) => {
							const datesDifferenceInDays = moment(
								new Date(krContributorDetailDashboard.startDate || new Date())
							).isAfter(new Date(krContributorDetailDashboard.dueDate || new Date()), 'days');
							if (Boolean(datesDifferenceInDays)) {
								setKRAttrDateError({
									error: t('startDateDueDateError'),
									helperText: t('startDateDueDateError'),
									type: 'Date',
								});
							} else {
								if (validateAddContributorForm(krContributorDetailDashboard)) {
									setKRAttrDateError(defaultKRDateError);
									onSaveBecomeContributorClick && onSaveBecomeContributorClick(event, krContributorDetailDashboard);
								}
							}
						}}
					/>
				</Box>
			)}
		</Box>
	);
};
