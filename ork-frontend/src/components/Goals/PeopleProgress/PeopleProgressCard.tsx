import React, { Fragment, useState } from 'react';
import {
	NativeChip as Chip,
	NativePopper as Popper,
	NativeGrow as Grow,
	NativePaper as Paper,
	NativeTooltip as Tooltip,
} from '../utils/NativeMui';
import { useClickAway } from '../hooks/useClickAway';
import { setLocalStorageItem } from '../utils/storage';
import { HOME, PEOPLEMAPS, USER_VIEW } from '../config/routes';
import {
	formatDate,
	formatFeedbackDate,
	getMonthDateYearTime,
	getRandomBackgroundColor,
	getRandomColor,
	getUserName,
} from '../utils/goalUtils';
import { OkrPopperMenu } from '../bridges/OkrPopperMenu';
import ProgressLabel from '../common/GoalsProgressLabel';
import { ProgressBar } from '../bridges/ProgressBar';
import { KeyResultIcon, ObjectiveIcon } from '../assets/icons/MyGoalSvg';
import { Enums } from '../config/enums';

export const PeopleProgressCard: React.FC<any> = (props) => {
	const { data, t, panelUsed, alignmentmapTab, cardId, handleOnClickPerformanceSnapshot = () => {} } = props;
	const directData = data.data ? data.data : data;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const contributorDetails = directData.contributorsLastSevenDaysProgress;
	const [okranchorEl, setOkrAnchorEl] = useState<any>(null);
	const [okropen, okrsetOpen] = useState<boolean>(false);
	const [scaleValue, setScaleValue] = React.useState<any>(1);
	const [openTeamMenu, setOpenTeamMenu] = useState<boolean>(false);
	const [anchorElTeam, setAnchorElTeam] = useState<HTMLElement | null>(null);

	const handleCloseTeam = (event: any) => {
		setAnchorElTeam(null);
		setOpenTeamMenu(false);
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(handleCloseTeam);

	/**
	 * Method to redirect user to people view when click on card
	 * @param e eventObject
	 * @param employeeObj Object
	 */
	const handleCardClick = async (e: any, directData: any) => {
		const employeeId = directData.employeeId;
		e.stopPropagation();
		e.preventDefault();
		window.scroll(0, 150);
		const dataObj = 'empId=' + employeeId;
		const resp = await props.getUserById(dataObj);
		if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: panelUsed || HOME,
					tabToOpen: 'directReport',
				})
			);

			if (panelUsed === '/alignment-maps') {
				setLocalStorageItem('currentUser', JSON.stringify(directData));
				void (props.navigate ? props.navigate(PEOPLEMAPS) : props.history?.push(PEOPLEMAPS));
				props.updateRoute(PEOPLEMAPS);
			} else {
				if (resp.data.entityList) {
					setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
				}
				props.resetOkr();
				void (props.navigate ? props.navigate(USER_VIEW) : props.history?.push(USER_VIEW));
				props.updateRoute(USER_VIEW);
			}
		}
	};

	const handleProgressOpen = (event: any) => {
		event.stopPropagation();
		event.preventDefault();
		setAnchorEl(event.currentTarget);
		setOpen(true);
		if (props.diagramInstance) {
			setScaleValue(scaleValue ? props.diagramInstance.scrollSettings.currentZoom : 1);
		}
	};
	const handleOpen = (event: any) => {
		setOkrAnchorEl(event.currentTarget);
		okrsetOpen(true);
		if (props.diagramInstance) {
			setScaleValue(scaleValue ? props.diagramInstance.scrollSettings.currentZoom : 1);
		}
	};
	const handleClose = () => {
		okrsetOpen(false);
		setOkrAnchorEl(null);
	};
	const handleOpenTeam = (event: any) => {
		setAnchorElTeam(event.currentTarget);
		setOpenTeamMenu(true);
	};

	return (
		<Fragment>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<div
					id={cardId || ''}
					onClick={(e) => {
						handleCardClick(e, directData);
					}}
					className='people-progress-card'
				>
					<div className='people-progress-card-top'>
						<div className='user-info v-center'>
							<div className='user-img'>
								{directData?.imagePath ? (
									<img
										className='avatar-default'
										alt={`${directData?.firstName} ${directData?.lastName}`}
										src={directData?.imagePath}
									/>
								) : (
									<span className='avatar-default'>
										{getUserName({
											firstName: directData?.firstName,
											lastName: directData?.lastName,
											fullName: directData?.fullname,
										})}
									</span>
								)}
							</div>
							<div className='user-info-details'>
								<div className='user-info-label'>
									<p>{`${directData?.firstName} ${directData?.lastName}`}</p>
								</div>
							</div>
						</div>
						<div className='people-progress-card-actions'>
							{props.panelUsed && props?.userSelectedCycle?.cycleStatus !== Enums.PAST_CYCLE_ID && (
								<div
									onClick={(e: any) => {
										e.stopPropagation();
									}}
								>
									<OkrPopperMenu
										poperClassName={
											alignmentmapTab
												? 'alignment-popper-menu min-w-[13.375em] okr-list-popper-menu alignment-direct-menu'
												: 'alignment-popper-menu min-w-[13.375em] okr-list-popper-menu dashboard-direct-menu'
										}
										{...props}
										okr={directData}
										directReports={true}
										panelUsed={props.panelUsed}
										t={t}
										poperPlacement={'bottom-end'}
										poperContainer={false}
										showGiveFeedback={1}
										diagramInstance={props.diagramInstance}
										handleOnClickPerformanceSnapshot={handleOnClickPerformanceSnapshot}
									/>
								</div>
							)}
						</div>
					</div>
					<div className='people-progress-mid'>
						<div className='people-progress-slider'>
							<ProgressBar score={directData.score} t={t} />
							<div className='progress-update-txt'>
								{directData.isLastProgressDateType ? (
									<h6>
										{t('lastpProgressOn')}
										{getMonthDateYearTime(directData.lastProgressDate)}
									</h6>
								) : (
									<h6>
										{t('lastpProgressOn')}
										{directData.lastProgressDate}
									</h6>
								)}
							</div>
						</div>
					</div>
					<div className='people-progress-bottom'>
						<div className='people-okr-count'>
							<div className='people-obj-count'>
								<ObjectiveIcon />
								<h6>{`${directData.okrCount} ${t('objectives')}`}</h6>
							</div>
							<div className='people-kr-count'>
								<KeyResultIcon />
								<h6>{`${directData.krCount} ${t('keyResults')}`}</h6>
							</div>
						</div>
						<div className='user-team-lists'>
							{directData?.employeeTeams.length > 0 &&
								directData?.employeeTeams.map(
									(item: any, index: number) =>
										index === 0 && (
											<Chip
												style={{
													backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
													color: getRandomBackgroundColor(item?.colorcode),
												}}
												className='user-team-chip'
												id={`user-team-chip-${index}`}
												avatar={
													item?.logoImagePath ? (
														<img className='avatar-default' alt={item?.teamName} src={item?.logoImagePath} />
													) : (
														<span
															className='avatar-default'
															style={{
																backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																color: getRandomBackgroundColor(item?.colorcode),
															}}
														>
															{getUserName({
																firstName: '',
																lastName: '',
																fullName: item?.teamName,
															})}
														</span>
													)
												}
												label={
													item?.teamName?.length > 10 ? (
														<Tooltip title={item?.teamName} arrow>
															<span>{item?.teamName.substring(0, 10)}...</span>
														</Tooltip>
													) : (
														item?.teamName
													)
												}
											/>
										)
								)}
							{directData?.employeeTeams.length > 1 && (
								<div
									className='other-user-team-chip'
									aria-owns={openTeamMenu ? 'mouse-over-popover' : undefined}
									aria-haspopup='true'
									onMouseOver={handleOpenTeam}
									onMouseLeave={handleCloseTeam}
								>
									<p>{`${directData?.employeeTeams.length - 1}`}</p>
									<Popper
										className='min-w-[13.375em] team-filter-list-menu'
										transition
										open={openTeamMenu}
										anchorEl={anchorElTeam}
										placement='bottom-start'
									>
										<Paper>
											<div role='menu' id='direct-report-team-list' ref={clickAwayRef}>
												{directData?.employeeTeams.length > 0 &&
													directData?.employeeTeams.map((item: any, index: number) => (
														<>
															{index > 0 && (
																<div
																	role='menuitem'
																	key={item?.teamId}
																	id={`team-name-${directData?.organizationName}`}
																>
																	<div>
																		<span
																			className='team-avatar-small'
																			style={{
																				backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																				color: getRandomBackgroundColor(item?.colorCode),
																			}}
																		>
																			{getUserName({
																				firstName: '',
																				lastName: '',
																				fullName: item?.teamName,
																			})}
																		</span>
																	</div>
																	<span>
																		<h5 className='team-filter-txt'>
																			{item?.teamName && item?.teamName.length > 12 ? (
																				<Tooltip arrow title={item?.teamName} aria-label='Teams'>
																					<p>{item?.teamName.substring(0, 12)}...</p>
																				</Tooltip>
																			) : (
																				<p>{item?.teamName}</p>
																			)}
																		</h5>
																	</span>
																	<ProgressLabel percentage={item} />
																</div>
															)}
														</>
													))}
											</div>
										</Paper>
									</Popper>
								</div>
							)}
						</div>
					</div>
				</div>
			</Grow>
		</Fragment>
	);
};
