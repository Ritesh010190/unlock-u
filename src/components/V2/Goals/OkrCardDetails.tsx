import React, { Fragment } from 'react';
import { Box, LinearProgress, Link } from '@material-ui/core';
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
	} = props;

	const ProgressCard = (cardDetails: any) => {
		const { cardName, cardData, cardClassName } = cardDetails;

		return (
			<Card className='okr-card-data okr-card-progress'>
				<CardContent>
					<Box className='obj-progress'>
						<Typography variant='h3' component='h2'>
							{cardData[0] && cardData[0].score ? `${cardData[0].score}%` : ''}
							{cardData[0] && cardData[0].score ? <br></br> : ''}
							{cardName}
						</Typography>
						{cardData[0] && cardData[0].score ? (
							<Typography>{cardData[0] && cardData[0].score ? `${cardData[0].score}%` : ''}</Typography>
						) : (
							<Typography>Quickly start to achieve your objective</Typography>
						)}
						<div className='bottom-div'>
							<div className={`progress-main disp-flex `}>
								<Typography variant='body2' className={`text-okr disp-flex ${cardClassName}`}>
									{'OKRs'}
								</Typography>
								<Typography variant='body2' className='text-percentage disp-flex'>
									{cardData[0] && cardData[0].objectiveCount ? cardData[0].objectiveCount : 0}
								</Typography>
							</div>
							<LinearProgress
								className={`linear-slider ${cardClassName}`}
								variant='determinate'
								value={cardData[0] && cardData[0].score ? cardData[0].score : 0}
							/>
							<Typography variant='body2'>{}</Typography>
						</div>
					</Box>
				</CardContent>
			</Card>
		);
	};

	return (
		<Fragment>
			<Box className='okr-card-main'>
				<Card className='okr-card-data'>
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
								{teamsOKR?.keyCount && teamsOKR?.keyCount > 0 ? (
									<Typography
										variant='body2'
										className={`progress-text disp-flex ${getCardColor(teamsOKR?.progressCode)}`}
									>
										{`${teamsOKR?.teamScore || 0}% Progress in last 7 Days`}
									</Typography>
								) : (
									<Typography variant='body2' className='progress-text disp-flex'>
										{`OKRs not yet created`}
									</Typography>
								)}
								<Typography variant='body2' className='text-percentage disp-flex'>
									{`${teamsOKR?.keyCount && teamsOKR?.keyCount > 0 ? teamsOKR?.teamScore || 0 : 0}%`}
								</Typography>
							</div>
							<LinearProgress
								className={`linear-slider ${getCardColor(teamsOKR?.progressCode)}`}
								variant='determinate'
								value={teamsOKR?.keyCount && teamsOKR?.keyCount > 0 ? teamsOKR?.teamScore || 0 : 0}
							/>
							<Typography variant='body2'>{}</Typography>
						</Box>
					</CardContent>
				</Card>

				<Box className='okr-card-inner'>
					<ProgressCard cardName={'On Track'} cardData={teamsOKRDetails?.onTrack} cardClassName={'green'} />
					<ProgressCard cardName={'Lagging'} cardData={teamsOKRDetails?.lagging} cardClassName={'yellow'} />
					<ProgressCard cardName={'At Risk'} cardData={teamsOKRDetails?.atRisk} cardClassName={'red'} />
					<ProgressCard cardName={'Not Started'} cardData={teamsOKRDetails?.notStarted} cardClassName={'grey'} />
				</Box>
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
					<TeamsOkrList {...props} teamOKRData={teamsOKRDetails?.myGoalOkrResponses} />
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
