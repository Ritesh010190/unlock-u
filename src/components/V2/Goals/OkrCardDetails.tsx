import React, { Fragment, useState, useEffect } from 'react';
import { Box, Typography } from '@material-ui/core';
import { NoListFound } from './NoListFound';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import WelcomeImage from '../../../images/my-goal-bg.svg';
import { OkrListingHead } from './OkrListing/OkrListHead';
import { TeamsOkrList } from './TeamsOkrList';
import '../Dashboard/style.scss';
import { ContributorsListPopover } from '../../Common/ContributorsListPopover';
import _ from 'lodash';
import { TeamsDashboard } from './TeamDashboard';
import { CreateObjective } from '../../OkrAction/CreateAlignOkr/CreateObjective';
import { getLocalStorageItem } from '../../../services/StorageService';

export const OkrCardDetails: React.FC<any> = (props) => {
	const {
		teamsOKRDetails,
		setTeamsOKRDetails,
		teamsOKR,
		t,
		currentUser,
		handleMenuAction,
		showAddGoal,
		getMyTeamOKR,
		fetchOkr,
		goalDetail,
	} = props;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const contributorDetails = teamsOKRDetails.contributorsLastSevenDaysProgress;
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [sortOrder, setSortOrder] = useState<string>('asc');
	const [isExpandAll, setIsExpandAll] = useState<boolean>(false);
	const [popupView, setPopupView] = useState<number>(0);
	// const teamData: any = JSON.parse(getLocalStorageItem('teamId') || '{}');

	// useEffect(() => {
	// 	const data = `teamId=${teamData?.teamId}&empId=${userDetail.employeeId}&cycle=${currentCycleId}&year=${year}`;
	// 	props.getTeamsOkrProgress(data);
	// }, []);

	const expandCollapseAll = (type: number) => {
		if (type === 1) {
			setIsExpandAll(!isExpandAll);
			const updatedList = teamsOKRDetails?.myGoalOkrResponses.map((item: any) => {
				if (isExpandAll) {
					item.expand = false;
				} else {
					item.expand = true;
				}
				return item;
			});
			setTeamsOKRDetails((prev: any) => {
				return {
					...prev,
					myGoalOkrResponses: updatedList,
				};
			});
		} else {
			setIsExpandAll(!isExpandAll);
			const updatedList = teamsOKRDetails?.myGoalOkrResponses.map((item: any) => {
				if (isExpandAll) {
					item.expand = false;
				} else {
					item.expand = true;
				}
				return item;
			});
			setTeamsOKRDetails(updatedList);
		}
	};

	const sortTeamGoalList = (e: any, column: any) => {
		let sortClass: any = 'desc';
		if (column === sortingColumn) {
			sortClass = sortOrder === 'asc' ? 'desc' : 'asc';
		}

		let list = teamsOKRDetails?.myGoalOkrResponses.map((subArray: any) => ({
			...subArray,
			myGoalsDetails: _.orderBy(subArray.myGoalsDetails, column, sortClass),
		}));
		list = _.orderBy(list, column, sortClass);
		setTeamsOKRDetails((prev: any) => {
			return {
				...prev,
				myGoalOkrResponses: list,
			};
		});
		setSortOrder(sortClass);
		setSortingColumn(column);
	};

	return (
		<Fragment>
			{props.teamsOkrProgressData && props.teamsOkrProgressData.hasOwnProperty('teamAvgScore') ? (
				<TeamsDashboard
					{...props}
					handleMenuAction={handleMenuAction}
					// teamsOKRDetails={teamsOKRDetails}
					teamsOKRDetails={props.teamsOkrProgressData}
					setAnchorEl={setAnchorEl}
					setOpen={setOpen}
					teamsOKR={teamsOKR}
				/>
			) : (
				''
			)}

			{!goalDetail.showAttributeDrawer && props.listOkrSuccess !== 'pending' && showAddGoal && (
				<Fragment>
					{props.okrMasterData && (
						<CreateObjective
							{...props}
							showAddGoal={showAddGoal}
							t={t}
							fetchOkr={fetchOkr}
							showAddGoalForm={props.showAddGoalForm}
							setGoalDetail={props.setGoalDetail}
							setIsGoalCreated={props.setIsGoalCreated}
							saveAndEditObjectiveAndKr={props.saveAndEditObjectiveAndKr}
							setFormSubmit={props.setFormSubmit}
							formSubmit={props.formSubmit}
							isGoalCreated={props.isGoalCreated}
							keyDetailObject={props.keyDetailObject}
							goalDetailObject={props.goalDetailObject}
							showApiMsgs={props.showApiMsgs}
							isTabChanged={props.isTabChanged}
							setIsTabChanged={props.setIsTabChanged}
							addObjectiveCallback={props.addObjectiveCallback}
						/>
					)}
				</Fragment>
			)}
			{teamsOKRDetails && teamsOKRDetails?.myGoalOkrResponses && teamsOKRDetails?.myGoalOkrResponses.length ? (
				<Fragment>
					<OkrListingHead
						sortGoalList={sortTeamGoalList}
						sortingColumn={sortingColumn}
						sortOrder={sortOrder}
						showArchiveList={false}
						expandCollapseAll={expandCollapseAll}
						isExpandAll={isExpandAll}
					/>
					<TeamsOkrList
						{...props}
						teamsOKR={teamsOKR}
						teamOKRData={teamsOKRDetails?.myGoalOkrResponses}
						getMyTeamOKR={getMyTeamOKR}
						fetchOkr={fetchOkr}
					/>
				</Fragment>
			) : (
				<Box className='welcome-content' id='welcome-id'>
					{showAddGoal ? (
						<Fragment>
							<OkrListingHead showAddGoal={showAddGoal} />
							<NoListFound showSkeleton={true} />
						</Fragment>
					) : currentUser ? (
						<Box textAlign='center'>
							<AnimatedIcon className='' width='516' type='image/svg+xml' alt='WelcomeImage' imagePath={WelcomeImage} />
							<Typography variant='h2'>{t('usersGoalNoDataMsg1')}</Typography>
							<Typography>{t('usersGoalNoDataMsg2')}</Typography>
						</Box>
					) : (
						<Box textAlign='center'>
							<AnimatedIcon className='' width='516' type='image/svg+xml' alt='WelcomeImage' imagePath={WelcomeImage} />
							<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
							<Typography>{t('myGoalNoDataMsg2')}</Typography>
						</Box>
					)}
				</Box>
			)}
			{open && (
				<ContributorsListPopover
					{...props}
					open={open}
					setOpen={setOpen}
					anchorEl={anchorEl}
					setAnchorEl={setAnchorEl}
					contributorDetails={contributorDetails}
					loginUserAvatar={false}
					poperContainer={false}
					popupView={popupView}
				/>
			)}
		</Fragment>
	);
};
