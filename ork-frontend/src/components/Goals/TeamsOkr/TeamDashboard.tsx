import React from 'react';
import { NativeSlider as Slider, NativeTooltip as Tooltip } from '../utils/NativeMui';
import '../../../styles/dashboard.scss';
import '../style.scss';
import {
	getUserName,
	getRandomBackgroundColor,
	getRandomColor,
	getUserDetails,
	getCurrentUserDetails,
} from '../utils/goalUtils';
import { TeamsPopperMenu } from './TeamsPopperMenu';
import { ProfileIcon } from '../assets/icons/CommonSvg';
import { setLocalStorageItem } from '../utils/storage';
import { USER_VIEW, HOME } from '../config/routes';
import { ProgressDownArrow, ProgressUpArrow } from '../assets/icons/ArrowSvg';
import { KeyResultIcon, ObjectiveIcon } from '../assets/icons/MyGoalSvg';

export const TeamsDashboard: React.FC<any> = (props) => {
	const { handleMenuAction, teamsOKRDetails, t, setAnchorEl, setOpen, teamsOKR, handleCardClick, cardDashboard } =
		props;

	const userDetail = getUserDetails();
	const currentUser = getCurrentUserDetails();

	const getCardColor = (progress: any) => {
		let colorClass = 'grey';
		if (progress) {
			if (progress?.toLowerCase() === 'ff9401') {
				colorClass = 'yellow';
			} else if (progress?.toLowerCase() === 'ff0000') {
				colorClass = 'red';
			} else if (progress?.toLowerCase() === '07a363') {
				colorClass = 'green';
			}
		}
		return colorClass;
	};

	const handleProgressOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};

	const ProgressCard = (cardDetails: any) => {
		const { cardName, cardData, cardClassName, cardType, cardId } = cardDetails;

		return (
			<div
				className={cardDashboard[cardType] ? 'progress-card active' : 'progress-card'}
				onClick={(e) => handleCardClick(e, cardType)}
				id={cardId}
			>
				<div className='progress-card-top'>
					{cardData && cardData[0] && cardData[0].score ? (
						<div className='user-progress-text'>
							<h2 id={`score-${cardId}`}>
								{`${cardData[0].score}`}
								<sup>%</sup>
							</h2>
							{/* {cardData[0]?.isDeltaVisible &&
								(cardData[0].lastSevenDaysProgress && cardData[0].lastSevenDaysProgress > 0 ? (
									<p className='progress-started' id={`delta-score-${cardId}`}>
										<ProgressUpArrow />
										{`${cardData[0].lastSevenDaysProgress}%`}
									</p>
								) : (
									<></>
								))} */}
						</div>
					) : (
						<h2>
							0<sup>%</sup>
						</h2>
					)}
					<div className={`progress-card-name ${cardClassName}`}>
						<span>{cardName}</span>
					</div>
				</div>
				<div className='progress-card-bottom'>
					<div className='progress-bar'>
						<Slider
							className={cardClassName || ''}
							id={`prgbar-${cardId}`}
							value={cardData && cardData[0] && cardData[0].score ? cardData[0].score : 0}
							aria-label=''
							valueLabelDisplay='off'
							marks={false}
							disabled
						/>
					</div>
					<div className='okrs-count'>
						<h6>{t('okrsLabel')}</h6>
						<h6 id={`okr-count-${cardId}`}>
							{cardData && cardData[0] && cardData[0].objectiveCount ? cardData[0].objectiveCount : 0}
						</h6>
					</div>
				</div>
			</div>
		);
	};
	const redirectToPeoplePage = (event: any, _team: any) => {
		event.preventDefault();
		event.stopPropagation();
		const { employeeId } = userDetail;
		_team.employeeId = _team.leaderEmployeeId;
		if (employeeId !== teamsOKR?.leaderDetails?.employeeId) {
			setLocalStorageItem('currentUser', JSON.stringify(_team || userDetail));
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
			void (props.navigate ? props.navigate(USER_VIEW) : props.history?.push(USER_VIEW));
			props.updateRoute(USER_VIEW);
		}
	};
	return (
		<div className='pad-container'>
			<div className='progress-cards team-progress-cards' id='dashboard'>
				<div className='okr-tabpanel-card' id='team-progress-card'>
					<div className='okr-tabpanel-card-top'>
						<div className='user-info user-team-info'>
							<div className='user-img'>
								{teamsOKRDetails?.teamLogo ? (
									<img
										className='w-10 h-10 rounded-full object-cover'
										alt={`${teamsOKRDetails?.firstName} ${teamsOKRDetails?.lastName}`}
										src={teamsOKRDetails?.teamLogo}
									/>
								) : (
									<span
										className='w-10 h-10 rounded-full inline-flex items-center justify-center text-sm font-medium avatar-default'
										style={{
											backgroundColor: getRandomBackgroundColor(teamsOKRDetails?.backGroundColorCode),
											color: getRandomColor(teamsOKRDetails?.colorCode),
										}}
									>
										{getUserName({ firstName: '', lastName: '', fullName: teamsOKRDetails?.teamName || '' })}
									</span>
								)}
							</div>
							<div className='user-info-details'>
								<div className='card-team-name'>
									<h6>{teamsOKRDetails.teamName} </h6>
									<h2 id='team-okr-progress'>
										{`${
											teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0
												? teamsOKRDetails?.teamAvgScore || 0
												: 0
										}`}
										<sup>%</sup>
									</h2>
								</div>

								<h6>
									{`Leader - `}
									{teamsOKRDetails?.leaderEmployeeId === 0 ? (
										teamsOKRDetails?.leaderName
									) : (
										<button
											className='link-button'
											onClick={(event: any) => {
												event.preventDefault();
												event.stopPropagation();
												redirectToPeoplePage(event, teamsOKRDetails);
											}}
										>
											{teamsOKRDetails?.leaderName}
										</button>
									)}
								</h6>
							</div>
						</div>
						<div className='okr-tabpanel-card-actions'>
							{/* {teamsOKRDetails.isDeltaVisible && (
								<>
									{teamsOKRDetails?.deltaProgress > 0 ? (
										<Tooltip title={`${t('deltaProgressHover')}`} arrow classes={{ popper: 'tooltip-layout9' }}>
											<p
												id='team-delta-prg-started'
												className='progress-started'
												onClick={handleProgressOpen}
											>
												<ProgressUpArrow />
												{`${teamsOKRDetails?.deltaProgress}%`}
											</p>
										</Tooltip>
									) : (
										<Tooltip title={`${t('deltaProgressHover')}`} arrow classes={{ popper: 'tooltip-layout9' }}>
											<p
												id='team-delta-prg-not-started'
												className='progress-not-started progress-started'
											>
												{teamsOKRDetails?.deltaProgress < 0 && <ProgressDownArrow />}
												{teamsOKRDetails?.deltaProgress}%
											</p>
										</Tooltip>
									)}
								</>
							)} */}
							<TeamsPopperMenu
								team={teamsOKRDetails}
								t={t}
								currentUser={currentUser}
								{...props}
								isTeamsDashboard={true}
								handleMenuAction={handleMenuAction}
							/>
						</div>
					</div>
					<div className='okr-tabpanel-card-bottom'>
						<div className='user-progress-bar'>
							<Slider
								className={`linear-slider ${getCardColor(teamsOKRDetails?.progressCode)}`}
								value={
									teamsOKRDetails?.keyCount && teamsOKRDetails?.keyCount > 0 ? teamsOKRDetails?.teamAvgScore || 0 : 0
								}
								aria-label=''
								valueLabelDisplay='off'
								marks={false}
								disabled
								id='team-avg-progress-bar'
							/>
						</div>
						<div className='tabpanel-okr-counts'>
							<div className='okr-counts-text'>
								<h6 id='okr-count'>
									<ObjectiveIcon />
									{`${teamsOKRDetails?.okrCount || 0} Objective(s)`}
								</h6>
								<h6 id='kr-count'>
									<KeyResultIcon />
									{`${teamsOKRDetails?.keyCount || 0} Key Result(s)`}
								</h6>
							</div>
							<div className='user-count-txt'>
								<Tooltip title={`${t('contributorsLabel')}`} arrow>
									<span>
										<ProfileIcon />
										<h6 id='team-emp-count'>{teamsOKRDetails?.teamEmployeeCount || 0}</h6>
									</span>
								</Tooltip>
							</div>
						</div>
					</div>
				</div>
				<ProgressCard
					cardType={'onTrack'}
					cardName={'On Track'}
					cardData={teamsOKRDetails?.onTrack}
					cardClassName={'green'}
					cardId={'team-on-track-card'}
				/>
				<ProgressCard
					cardType={'lagging'}
					cardName={'Lagging'}
					cardData={teamsOKRDetails?.lagging}
					cardClassName={'yellow'}
					cardId={'team-lagging-card'}
				/>
				<ProgressCard
					cardType={'atRisk'}
					cardName={'At Risk'}
					cardData={teamsOKRDetails?.atRisk}
					cardClassName={'red'}
					cardId={'team-at-risk-card'}
				/>
				<ProgressCard
					cardType={'notStarted'}
					cardName={'Not Started'}
					cardData={teamsOKRDetails?.notStarted}
					cardClassName={'grey'}
					cardId={'team-not-started-card'}
				/>
			</div>
		</div>
	);
};
