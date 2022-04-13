import React, { Fragment, useEffect, useState } from 'react';
import { Box, Slide, Dialog, DialogContent, DialogContentText, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { getUserDetails, getSelectedTeamDetails, getCurrentUserDetails } from '../../config/utils';
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';
import GuidedTour from '../Common/GuidedTour';
import { PeopleHeader } from '../V2/PageHeader/PeopleHeader';
import { Enums } from '../../config/enums';
import { OkrListing } from '../V2/Goals/OkrListing';
import '../V2/Goals/style.scss';
import clone from 'clone';
import { HOME } from '../../config/app-url';

export const TeamView: React.FC<any> = (props) => {
	const isGuidedTourShow = process.env.REACT_APP_ISGUIDEDTOURSHOW;
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const [listTeamResult, setListTeamResult] = useState<any>({});

	const [openDialog, setOpenDialog] = useState<boolean>(false);
	const year = getLocalStorageItem('currentYear') || null;
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const selectedYear = getLocalStorageItem('year') || year;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const userDetail: any = getUserDetails();
	const currentOrgData: any = getSelectedTeamDetails();
	const [myGoalList, setMyGoalList] = useState<any>([]);
	const [teamDetails, setTeamDetails] = useState<any>({});
	useEffect(() => {
		removeLocalStorageItem('currentUser');
		props.getOkrStatusList(`organisationId=${userDetail?.organisationId}`);
		if (currentOrgData) {
			getTeamView();
			setTeamDetails({
				backGroundColorCode: currentOrgData.backGroundColorCode,
				colorCode: currentOrgData.colorCode,
				fullName: currentOrgData.teamName,
				firstName: currentOrgData.teamName,
				imagePath: currentOrgData.logoImagePath,
			});
		} else {
			props.history.push(HOME);
			props.updateRoute(HOME);
		}
	}, []);

	const handleDialogClose = () => {
		setOpenDialog(false);
	};
	const getTeamView = async () => {	

		let response = await props.getMyTeamGoalDetails(
			'teamId=' + currentOrgData.teamId + '&cycle=' + cycleId + '&year=' + selectedYear
		);

		if (response.data.status === Enums.STATUS_SUCCESS) {
			const allListData =
				(response.data.entity.myGoalOkrResponses && clone(response.data.entity.myGoalOkrResponses)) || [];
			setMyGoalList(allListData);
			setListTeamResult({
				...response.data.entity,
				avgScore: response.data.entity.teamAvgScore,
				notStarted:
					response.data.entity?.notStarted?.length > 0 ? response.data.entity.notStarted[0].objectiveCount : 0,
				atRisk: response.data.entity.atRisk[0].objectiveCount,
				lagging: response.data.entity.lagging[0].objectiveCount,
				onTrack: response.data.entity.onTrack[0].objectiveCount,
				designation: t('leaderLabelText') + ' - ' + response.data.entity.leaderName,
				department: response.data.entity.teamEmployeeCount + ' ' + t('membersLabel'),
				isScoreLocked: true,
			});
		} else {
			enqueueSnackbar(response?.data?.messageList.message, {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	return (
		<Fragment>
			{currentOrgData && (
				<Dialog
					className='search-dialog'
					open={openDialog}
					onClose={handleDialogClose}
					aria-labelledby='responsive-dialog-title'
					TransitionComponent={Slide}
					transitionDuration={{ enter: 500, exit: 800 }}
				>
					<DialogContent>
						<DialogContentText>
							<Typography variant='h4'>
								{currentOrgData
									? t('watchingObjective', { name: `${currentOrgData.firstName} ${currentOrgData.lastName}` })
									: ''}
							</Typography>
							<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleDialogClose} />
						</DialogContentText>
					</DialogContent>
				</Dialog>
			)}

			<Fragment>
				{/* {!showArchiveList && ( */}
				<Box
					className='content-header'
					display='flex'
					alignItems='center'
					justifyContent='space-between'
					id='goal-header'
				>
					{/* {listOkrSuccess === 'success' && ( */}
					<Box className='content-header-wrap'>
						<Box className='content-header-left'>
							{teamDetails && <PeopleHeader {...props} currentUser={teamDetails} listOkrResult={listTeamResult} />}
						</Box>
					</Box>
					{/* )} */}
				</Box>
				{/* )} */}
			</Fragment>
			<Box className={`wrapper-container`} id='wrap-container'>
				{
					<Box className='my-goals-area' id='myObjective'>
						<OkrListing
							{...props}
							showAddGoal={false}
							currentCycleId={currentCycleId}
							fetchOkr={getTeamView}
							t={t}
							goalDetail={{}}
							provided={{}}
							snapshot={{}}
							isLocked={true}
							getItemStyle={() => {}}
							//currentUser={currentUser}
							showEditLoader={{ status: '', id: 0 }}
							listOkrResult={listTeamResult}
							setMyGoalList={setMyGoalList}
							listOkrSuccess={'success'}
							myGoalList={myGoalList}
							showArchiveList={false}
							readOnlyView={true}
						/>
					</Box>
				}
			</Box>

			{isGuidedTourShow === 'true' && <GuidedTour {...props} />}
		</Fragment>
	);
};
