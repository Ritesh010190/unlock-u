import React, { Fragment } from 'react';
import { Box, LinearProgress, Link, Slider } from '@material-ui/core';
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardContent from '@material-ui/core/CardContent';
import Avatar from '@material-ui/core/Avatar';
import Typography from '@material-ui/core/Typography';
import { getFullName, getUserName } from '../../../config/utils';
import { TeamsPopperMenu } from './TeamsPopperMenu';
import { NoListFound } from './NoListFound';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import WelcomeImage from '../../../images/my-goal-bg.svg';
import { OkrListingHead } from './OkrListing/OkrListHead';
import { TeamsOkrList } from './TeamsOkrList';
import '../Dashboard/style.scss';
import { ProfileIcon } from '../../../config/svg/CommonSvg';

export const OkrCardDetails: React.FC<any> = (props) => {
	const {
		teamsOKRDetails,
		teamsOKR,
		getCardColor,
		getRandomBackgroundColor,
		getRandomColor,
		redirectToPeoplePage,
		t,
		currentUser,
		handleMenuAction,
		showAddGoal,
		getMyTeamOKR,
	} = props;

	const ProgressCard = (cardDetails: any) => {
		const { cardName, cardData, cardClassName } = cardDetails;

		return (
			<Box className='progress-card'>
				<Box className='progress-card-top'>
					{cardData[0] && cardData[0].score ? (
						<Typography className='bold-text' variant='h3'>
							{`${cardData[0].score}%`}
						</Typography>
					) : (
						<></>
					)}
					<Typography variant='h3'>{cardName}</Typography>
					{cardName === 'Not Started' && (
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
							value={cardData[0] && cardData[0].score ? cardData[0].score : 20}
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

	return (
		<Fragment>
			<Box className='progress-cards team-progress-cards'>
				<Card className='okr-card-data progress-main-card'>
					<CardHeader
						avatar={
							<Avatar
								style={{
									backgroundColor: teamsOKRDetails?.teamLogo ? 'transparent' : getRandomBackgroundColor(),
									color: teamsOKRDetails?.teamLogo ? 'transparent' : getRandomColor(),
								}}
								src={teamsOKRDetails?.teamLogo}
							>
								{getUserName({ firstName: '', lastName: '', fullName: teamsOKRDetails?.teamName || '' })}
							</Avatar>
						}
						action={
							<TeamsPopperMenu
								team={teamsOKR}
								t={t}
								currentUser={currentUser}
								{...props}
								handleMenuAction={handleMenuAction}
								type={'teamsOKR'}
							/>
						}
						title={teamsOKRDetails?.teamName || ''}
						subheader={
							<Typography variant='body2'>
								{`Leader - `}
								<Link
									href='#'
									onClick={(event: any) => {
										event.preventDefault();
										event.stopPropagation();
										redirectToPeoplePage(event, teamsOKR);
									}}
								>
									{getFullName({
										firstName: teamsOKR?.leaderDetails?.firstName,
										lastName: teamsOKR?.leaderDetails?.lastName,
									})}
								</Link>
							</Typography>
						}
					/>
					<CardContent>
						<Box className='obj-progress'>
							<div className={`progress-main disp-flex `}>
								{teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0 ? (
									<Typography
										variant='body2'
										className={`progress-text disp-flex ${getCardColor(teamsOKR?.progressCode)}`}
									>
										{`${teamsOKRDetails?.teamAvgScore || 0}% Progress in last 7 Days`}
									</Typography>
								) : (
									<Typography variant='body2' className='progress-text disp-flex'>
										{`OKRs not yet created`}
									</Typography>
								)}
								<Typography variant='body2' className='text-percentage disp-flex'>
									{`${
										teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0 ? teamsOKRDetails?.teamAvgScore || 0 : 0
									}%`}
								</Typography>
							</div>
							<LinearProgress
								className={`linear-slider ${getCardColor(teamsOKR?.progressCode)}`}
								variant='determinate'
								value={
									teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0 ? teamsOKRDetails?.teamAvgScore || 0 : 0
								}
							/>
							<Box className='progress-card-bottom'>
								<Box className='okr-counts-text'>
									<Typography variant='body2'>{`${teamsOKRDetails?.okrCount || 0} Objectives`}</Typography>
									<Typography variant='body2'>{`${teamsOKRDetails?.keyCount || 0} Key Results`}</Typography>
								</Box>
								<Box className='user-count-txt'>
									<ProfileIcon />
									<Typography variant='body2'>{teamsOKRDetails?.teamEmployeeCount || 0}</Typography>
								</Box>
							</Box>
						</Box>
					</CardContent>
				</Card>
				<ProgressCard cardName={'On Track'} cardData={teamsOKRDetails?.onTrack} cardClassName={'green'} />
				<ProgressCard cardName={'Lagging'} cardData={teamsOKRDetails?.lagging} cardClassName={'yellow'} />
				<ProgressCard cardName={'At Risk'} cardData={teamsOKRDetails?.atRisk} cardClassName={'red'} />
				<ProgressCard cardName={'Not Started'} cardData={teamsOKRDetails?.notStarted} cardClassName={'grey'} />
			</Box>

			<Box marginTop={4}>
				<OkrListingHead
					sortGoalList={props.sortGoalList}
					sortingColumn={props.sortingColumn}
					sortOrder={props.sortOrder}
					showArchiveList={false}
					expandCollapseAll={(type: any) => {
						console.log(type);
					}}
					isExpandAll={false}
				/>
				{teamsOKRDetails && teamsOKRDetails?.myGoalOkrResponses && teamsOKRDetails?.myGoalOkrResponses.length ? (
					<TeamsOkrList
						{...props}
						teamsOKR={teamsOKR}
						teamOKRData={teamsOKRDetails?.myGoalOkrResponses}
						getMyTeamOKR={getMyTeamOKR}
					/>
				) : (
					<Box className='welcome-content' id='welcome-id'>
						{showAddGoal ? (
							<Fragment>
								<OkrListingHead showAddGoal={showAddGoal} />
								<NoListFound t={t} showSkeleton={true} />
							</Fragment>
						) : currentUser ? (
							<Box textAlign='center'>
								<AnimatedIcon
									className=''
									width='516'
									type='image/svg+xml'
									alt='WelcomeImage'
									imagePath={WelcomeImage}
								/>
								<Typography variant='h2'>{t('usersGoalNoDataMsg1')}</Typography>
								<Typography>{t('usersGoalNoDataMsg2')}</Typography>
							</Box>
						) : (
							<Box textAlign='center'>
								<AnimatedIcon
									className=''
									width='516'
									type='image/svg+xml'
									alt='WelcomeImage'
									imagePath={WelcomeImage}
								/>
								<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
								<Typography>{t('myGoalNoDataMsg2')}</Typography>
							</Box>
						)}
					</Box>
				)}
			</Box>
		</Fragment>
	);
};
