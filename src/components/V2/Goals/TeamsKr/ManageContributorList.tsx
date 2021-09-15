import React, { Fragment, useState, useCallback, useEffect } from 'react';
import { Avatar, Box, Typography, ListItemText } from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../../config/utils';
import { AddEditContributorDetail } from './AddEditContributorDetail';
import { KrContributorList } from '../KeyResult/KrContributorList';
import { OKRDrawer } from '../../../Common/OKRDrawer';

export const ManageContributorList: React.FC<any> = (props) => {
	const {
		open,
		setOpen,
		t,
		objectiveDetail,
		keyData,
		keyAttribute,
		contributorDetails,
		objectiveEndDate,
		getCurrencyIcon,
		okrMasterData,
		onDeleteContributor,
		goalTypeId,
		goalDetail,
		durationCycleDetail,
		objectiveStartDate,
		selectedContributorDetails,
		setContributorDetails,
		onSaveContributorDetailClick,
		updateKeyAttrDetail,
		setIsContributorUpdated,
		teamData,
	} = props;

	const [currentScreen, setCurrentScreen] = useState<number>(0);
	const [selectedContibutorD, setSelectedContibutorD] = useState<any>({});
	const [teamDetails, setTeamDetails] = useState<any>({});

	useEffect(() => {
		if (teamData && teamData !== '') {
			setTeamDetails({ fullName: teamData.teamName });
		}
	}, [teamData]);

	const handleClose = () => {
		setOpen(false);
		setCurrentScreen(0);
	};

	const handleCancel = () => {
		setCurrentScreen(0);
		handleClose();
	};

	const handleBack = (screenNum: number) => {
		setCurrentScreen(screenNum);
	};

	const handleNext = async (screenNumber: number) => {
		setCurrentScreen(screenNumber);
	};

	const onEditContributor = (e: any, item: any, action: string) => {
		setSelectedContibutorD(item);
		setCurrentScreen(1);
	};
	const onHandleSaveClick = () => {};

	const onSaveContributorDetails = (event: any, krContributorDetail: any) => {
		let updateContributors = Object.assign([], contributorDetails);
		updateContributors.forEach((element: any, index: number) => {
			if (element.employeeId === krContributorDetail.employeeId) {
				updateContributors[index] = krContributorDetail;
			}
		});
		setContributorDetails(updateContributors);
		updateKeyAttrDetail('contributors', updateContributors);
		setIsContributorUpdated(true);
		handleBack(0);
	};

	return (
		<Fragment>
			{currentScreen === 1 ? (
				<AddEditContributorDetail
					{...props}
					t={t}
					type={2}
					keyData={keyData}
					durationCycleDetail={durationCycleDetail}
					objectiveStartDate={objectiveStartDate}
					objectiveEndDate={objectiveEndDate}
					selectedContributorDetails={selectedContibutorD}
					onHandleCancelClick={() => {}}
					onSaveContributorDetailClick={onSaveContributorDetails}
					getCurrencyIcon={getCurrencyIcon}
					handleBack={handleBack}
					handleCancel={handleCancel}
					onHandleSaveClick={onHandleSaveClick}
					isIndividual={true}
				/>
			) : (
				<OKRDrawer
					open={open}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('contributorsLabel')}
					children={
						<Box className='okr-drawer-content'>
							<KrContributorList
								{...props}
								contributorDetails={contributorDetails}
								keyAttribute={keyAttribute}
								keyData={keyData}
								objectiveEndDate={objectiveEndDate}
								getCurrencyIcon={getCurrencyIcon}
								onDeleteContributor={onDeleteContributor}
								onEditContributor={onEditContributor}
								teamDetails={teamDetails}
								t={props.t}
								goalTypeId={
									goalDetail && goalDetail?.okr?.goalTypeId ? goalDetail.okr.goalTypeId : objectiveDetail.goalTypeId
								}
							/>
						</Box>
					}
					moreButton={false}
					handleDrawerClose={handleCancel}
					handleSaveClick={(event: any) => {
						handleNext(1);
					}}
					handleCancelClick={handleCancel}
					hideDefaultButton={currentScreen === 0}
					isSaveButtonDisabled={false}
					saveButtonText={'Next'}
					showBackButton={currentScreen === 1}
					drawerClassName={'okr-right-panel kr-sub-panel'}
				/>
			)}
		</Fragment>
	);
};
