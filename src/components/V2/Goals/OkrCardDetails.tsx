import React, { Fragment, useState } from 'react';
import { Box, Link, Slider, Avatar, Typography } from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { TeamsPopperMenu } from './TeamsPopperMenu';
import { NoListFound } from './NoListFound';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import WelcomeImage from '../../../images/my-goal-bg.svg';
import { OkrListingHead } from './OkrListing/OkrListHead';
import { TeamsOkrList } from './TeamsOkrList';
import '../Dashboard/style.scss';
import { ProfileIcon } from '../../../config/svg/CommonSvg';
import { setLocalStorageItem } from '../../../services/StorageService';
import { USER_VIEW, HOME } from '../../../config/app-url';
import { ProgressUpArrow } from '../../../config/svg/ArrowSvg';
import { ContributorsListPopover } from '../../Common/ContributorsListPopover';
import _ from 'lodash';

export const OkrCardDetails: React.FC<any> = (props) => {
	const {
		teamsOKRDetails,
		setTeamsOKRDetails,
		teamsOKR,
		getCardColor,
		userDetail,
		t,
		currentUser,
		handleMenuAction,
		showAddGoal,
		getMyTeamOKR,
		fetchOkr,
	} = props;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const contributorDetails = teamsOKRDetails.contributorsLastSevenDaysProgress;
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [sortOrder, setSortOrder] = useState<string>('asc');

	const handleProgressOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};

	const ProgressCard = (cardDetails: any) => {
		const { cardName, cardData, cardClassName } = cardDetails;

		return (
			<Box className='progress-card'>
				<Box className='progress-card-top'>
					{cardData[0] && cardData[0].score ? (
						<Box className='user-progress-text'>
							<Typography className='bold-text' variant='h3'>
								{`${cardData[0].score}%`}
							</Typography>
							{cardData[0]?.isDeltaVisible &&
								(cardData[0].lastSevenDaysProgress && cardData[0].lastSevenDaysProgress > 0 ? (
									<Typography variant='body2' className='progress-started'>
										<ProgressUpArrow />
										{`${cardData[0].lastSevenDaysProgress}%`}
									</Typography>
								) : (
									<></>
								))}
						</Box>
					) : (
						<></>
					)}
					<Typography variant='h3'>{cardName}</Typography>
					{cardData[0] && cardData[0].score === 0 && (
						<Typography variant='h5'>Quickly Start to achieve your Objective(s)</Typography>
					)}
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='okrs-count'>
						<Typography variant='body2'>OKRs</Typography>
						<Typography variant='h5'>
							{cardData[0] && cardData[0].objectiveCount ? cardData[0].objectiveCount : 0}
						</Typography>
					</Box>
					<Box className='progress-bar'>
						<Slider
							className={cardClassName || ''}
							value={cardData[0] && cardData[0].score ? cardData[0].score : 0}
							aria-label=''
							valueLabelDisplay='off'
							marks={false}
							disabled
						/>
					</Box>
				</Box>
			</Box>
		);
	};
	const redirectToPeoplePage = (event: any, _team: any) => {
		event.preventDefault();
		event.stopPropagation();
		const { employeeId } = userDetail;
		if (employeeId !== teamsOKR?.leaderDetails?.employeeId) {
			setLocalStorageItem('currentUser', JSON.stringify(teamsOKR?.leaderDetails || userDetail));
			// setting redirect url for dashboard teamsOkr tab
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: HOME,
					tabToOpen: 'TEAMSOKR',
					teamDetails: true,
				})
			);
			props.resetOkr();
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};

	const [isExpandAll, setIsExpandAll] = useState<boolean>(false);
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
			<Box className='progress-cards team-progress-cards'>
				<Box className='okr-tabpanel-card'>
					<Box className='okr-tabpanel-card-top'>
						<Box className='user-info-details'>
							{teamsOKRDetails?.teamLogo ? (
								<Avatar
									alt={`${teamsOKRDetails?.firstName} ${teamsOKRDetails?.lastName}`}
									src={teamsOKRDetails?.teamLogo}
								/>
							) : (
								<Avatar
									className='avatar-default'
									style={{
										backgroundColor: getRandomBackgroundColor(teamsOKRDetails?.backGroundColorCode),
										color: getRandomColor(teamsOKRDetails?.colorCode),
									}}
								>
									{getUserName({ firstName: '', lastName: '', fullName: teamsOKRDetails?.teamName || '' })}
								</Avatar>
							)}
							<Box className='user-info-text'>
								<Typography variant='h4'>{teamsOKRDetails.teamName}</Typography>
								<Typography variant='body2'>
									{`Leader - `}
									<Link
										href='#'
										onClick={(event: any) => {
											event.preventDefault();
											event.stopPropagation();
											redirectToPeoplePage(event, teamsOKRDetails);
										}}
									>
										{teamsOKRDetails?.leaderName}
									</Link>
								</Typography>
							</Box>
						</Box>
						<Box className='okr-tabpanel-card-actions'>
							<TeamsPopperMenu
								team={teamsOKRDetails}
								t={t}
								currentUser={currentUser}
								{...props}
								isTeamsDashboard={true}
								handleMenuAction={handleMenuAction}
							/>
						</Box>
					</Box>
					<Box className='okr-tabpanel-card-bottom'>
						<Box className='user-progress-text'>
							{teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0 ? (
								teamsOKRDetails?.isDeltaVisible &&
								(teamsOKRDetails?.lastSevenDaysProgress > 0 ? (
									<Typography variant='body2' className='progress-started' onClick={handleProgressOpen}>
										<ProgressUpArrow />
										{`${teamsOKRDetails?.lastSevenDaysProgress || 0}% Progress in last 7 Days`}
									</Typography>
								) : (
									<Typography variant='body2' className='progress-not-started'>
										0% Progress in last 7 Days
									</Typography>
								))
							) : (
								<Typography variant='body2'>{`OKRs not yet created`}</Typography>
							)}
							<Typography variant='h2'>
								{`${
									teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0 ? teamsOKRDetails?.teamAvgScore || 0 : 0
								}%`}
							</Typography>
						</Box>
						<Box className='user-progress-bar'>
							<Slider
								className={`linear-slider ${getCardColor(teamsOKRDetails?.progressCode)}`}
								value={
									teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0 ? teamsOKRDetails?.teamAvgScore || 0 : 0
								}
								aria-label=''
								valueLabelDisplay='off'
								marks={false}
								disabled
							/>
						</Box>
						<Box className='tabpanel-okr-counts'>
							<Box className='okr-counts-text'>
								<Typography variant='body2'>{`${teamsOKRDetails?.okrCount || 0} Objective(s)`}</Typography>
								<Typography variant='body2'>{`${teamsOKRDetails?.keyCount || 0} Key Result(s)`}</Typography>
							</Box>
							<Box className='user-count-txt'>
								<ProfileIcon />
								<Typography variant='body2'>{teamsOKRDetails?.teamEmployeeCount || 0}</Typography>
							</Box>
						</Box>
					</Box>
				</Box>
				<ProgressCard cardName={'On Track'} cardData={teamsOKRDetails?.onTrack} cardClassName={'green'} />
				<ProgressCard cardName={'Lagging'} cardData={teamsOKRDetails?.lagging} cardClassName={'yellow'} />
				<ProgressCard cardName={'At Risk'} cardData={teamsOKRDetails?.atRisk} cardClassName={'red'} />
				<ProgressCard cardName={'Not Started'} cardData={teamsOKRDetails?.notStarted} cardClassName={'grey'} />
			</Box>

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
							<NoListFound t={t} showSkeleton={true} />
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
				/>
			)}
		</Fragment>
	);
};
