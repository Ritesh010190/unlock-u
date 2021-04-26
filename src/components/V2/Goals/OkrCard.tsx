import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	ClickAwayListener,
	Grow,
	LinearProgress,
	Link,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
} from '@material-ui/core';
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardContent from '@material-ui/core/CardContent';
import Avatar from '@material-ui/core/Avatar';
import Typography from '@material-ui/core/Typography';
import {
	amber,
	blue,
	blueGrey,
	brown,
	cyan,
	deepOrange,
	deepPurple,
	green,
	grey,
	indigo,
} from '@material-ui/core/colors';
import { getFullName, getUserName } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { OKRButton } from '../../Common/OKRButton';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';
import { CancelIcon } from '../../../config/svg/Action';
import { setLocalStorageItem } from '../../../services/StorageService';
import { USER_VIEW } from '../../../config/app-url';
import { TeamsPopperMenu } from './TeamsPopperMenu';
import AlertDialog from '../../Common/Dialog';
import { OkrCardDetails } from './OkrCardDetails';

const getRandomBackgroundColor = () => {
	const randomIndex = Math.floor(Math.random() * 10);
	const colorArr: any = [
		amber[300],
		blue[300],
		blueGrey[300],
		brown[300],
		cyan[300],
		deepOrange[300],
		deepPurple[300],
		green[300],
		grey[300],
		indigo[300],
	];
	return colorArr[randomIndex];
};
const getRandomColor = () => {
	const randomIndex = Math.floor(Math.random() * 10);
	const colorArr: any = [
		amber[900],
		blue[900],
		blueGrey[900],
		brown[900],
		cyan[900],
		deepOrange[900],
		deepPurple[900],
		green[900],
		grey[900],
		indigo[900],
	];
	return colorArr[randomIndex];
};

export const OkrCard: React.FC<any> = (props) => {
	const {
		getMyTeamDetails,
		userDetail,
		currentCycleId,
		year,
		showApiMsgs,
		t,
		currentUser,
		updateNudgeTeams,
		getMyTeamOKRDetails,
	} = props;
	const [teamDetails, setTeamDetails] = useState<any>(null);
	const [teamsOKR, setTeamsOKR] = useState<any>(null);
	const [modalProps, setModalProps] = useState({
		open: false,
		type: '',
		message: '',
		module: '',
		details: { teamId: 0, teamName: '' },
		actionType: '',
	});
	const [openTeamMenu, setOpenTeamMenu] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [teamsOKRDetails, setTeamsOKRDetails] = useState<any>(null);

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenTeamMenu(anchorEl ? false : true);
	};

	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenTeamMenu(false);
	};

	useEffect(() => {
		getTeamDetails();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	// useEffect(() => {
	// 	console.log(props.okrType);
	// 	if (props.okrType === 'team') {
	// 		const teamDetails = localStorage.getItem('teamId');
	// 		console.log(teamDetails);
	// 		if (teamDetails) {
	// 			getMyTeamOKR(JSON.parse(teamDetails));
	// 		}
	// 	}
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [props.okrType]);

	const getTeamDetails = () => {
		props.showLoader(true);
		localStorage.removeItem('teamId');
		getMyTeamDetails(`empId=${userDetail.employeeId}&cycle=${currentCycleId}&year=${year}`)
			.then((response: any) => {
				if (
					response?.data &&
					response?.data?.status === Enums.STATUS_SUCCESS &&
					response?.data?.entityList &&
					response?.data?.entityList.length > 0
				) {
					const { entityList } = response?.data;
					setTeamDetails(entityList);
				} else {
					const { messageList } = response?.data;
					if (messageList) {
						const keys = Object.keys(messageList);
						const messages = keys.map((item) => messageList[item]);
						showApiMsgs(messages, 'error');
					}
					setTeamDetails([]);
				}
				props.showLoader(false);
			})
			.catch((_error: any) => {
				showApiMsgs('There is no Team Okr for the particular EmployeeId.', 'error');
				setTeamDetails([]);
				props.showLoader(false);
			});
	};
	const getMyTeamOKR = (teamDetails: any) => {
		const { teamId } = teamDetails;
		if (teamId) {
			props.showLoader(true);
			setTeamsOKRDetails(null);
			getMyTeamOKRDetails(`teamId=${teamId}&empId=${userDetail.employeeId}&cycle=${currentCycleId}&year=${year}`)
				.then((response: any) => {
					const { data } = response;
					setTeamsOKR(teamDetails);
					if (data && data?.status === Enums.STATUS_SUCCESS && data?.entity) {
						setTeamsOKRDetails(data?.entity);
					} else {
						const { messageList, entity } = response?.data;
						if (messageList) {
							const keys = Object.keys(messageList);
							const messages = keys.map((item) => messageList[item]);
							showApiMsgs(messages, 'error');
						}
						setTeamsOKRDetails(entity);
					}
					props.showLoader(false);
				})
				.catch((_error: any) => {
					showApiMsgs('There is no Okr for the particular Team.', 'error');
					props.showLoader(false);
				});
		}
	};

	const getCardColor = (progress: any) => {
		let colorClass = 'grey';
		if (progress) {
			if (progress?.toLowerCase() === 'ffc200') {
				colorClass = 'yellow';
			} else if (progress?.toLowerCase() === 'ff2200') {
				colorClass = 'red';
			} else if (progress?.toLowerCase() === '60a917') {
				colorClass = 'green';
			}
		}
		return colorClass;
	};
	const redirectToPeoplePage = (event: any, team: any) => {
		event.preventDefault();
		event.stopPropagation();
		const { employeeId } = userDetail;
		const { leaderEmployeeId } = team;
		if (employeeId !== leaderEmployeeId) {
			setLocalStorageItem('currentUser', JSON.stringify(team?.leaderDetails || userDetail));
			props.resetOkr();
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};
	const viewSelectedTeamsOkr = (event: any, selectedTeamDetails: any, teamName: string) => {
		event.preventDefault();
		event.stopPropagation();
		if (teamName === 'All') {
			// View All Teams
			setTeamsOKR(null);
			localStorage.removeItem('teamId');
		} else {
			// viewTeams OKR
			getMyTeamOKR(selectedTeamDetails);
			localStorage.setItem('teamId', JSON.stringify(selectedTeamDetails));
		}
	};
	const handleMenuAction = (menuName: string, selectedTeamDetails: any, type: string) => {
		if (menuName === 'viewOKR') {
			// viewTeams OKR
			getMyTeamOKR(selectedTeamDetails);
			localStorage.setItem('teamId', JSON.stringify(selectedTeamDetails));
		} else if (menuName === 'nudgeTeam') {
			setModalProps({
				open: true,
				type: 'nudgeTeam',
				message: 'Are you sure want to nudge this team?',
				module: 'nudgeTeam',
				details: selectedTeamDetails,
				actionType: type,
			});
		}
	};
	const handleCloseModal = async (event: any, type: Number) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 1) {
			const { teamId, teamName } = modalProps?.details;
			const apiRequest = {
				teamName: teamName || '',
				teamId: teamId || 0,
				cycle: currentCycleId || 0,
				year: year || 0,
			};
			updateNudgeTeams(apiRequest)
				.then((response: any) => {
					if (response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
						const { messageList } = response?.data;
						if (messageList) {
							const keys = Object.keys(messageList);
							const messages = keys.map((item) => messageList[item]);
							showApiMsgs(messages, 'success');
						}
						if (modalProps?.actionType === 'teamsOKR') {
							getMyTeamOKR(modalProps?.details);
							localStorage.setItem('teamId', JSON.stringify(modalProps?.details));
						} else {
							getTeamDetails();
						}
					} else {
						const { messageList } = response?.data;
						if (messageList) {
							const keys = Object.keys(messageList);
							const messages = keys.map((item) => messageList[item]);
							showApiMsgs(messages, 'error');
						}
					}
				})
				.catch((_error: any) => {
					showApiMsgs(t('internalServerError'), 'error');
				});
		}
		setModalProps({
			open: false,
			type: '',
			message: '',
			module: '',
			details: { teamId: 0, teamName: '' },
			actionType: '',
		});
	};
	const getAttentionTeamsCount = () => {
		const filterData =
			teamDetails && teamDetails?.length > 0
				? teamDetails.filter(
						(item: any) => item?.keyCount > 0 && (item.progress === Enums.ONE || item.progress === Enums.TWO) && item
				  )
				: 0;
		return (filterData && filterData.length) || 0;
	};

	return (
		<Fragment>
			<Box className='okr-tabpanel-actions'>
				<Box className='teams-filter'>
					<Box className='teams-filter-btns'>
						{teamDetails && teamDetails?.length > 0 && (
							<OKRButton
								className={`all-teams-btn ${teamsOKR ? '' : 'active'}`}
								text='All'
								handleClick={(event: any) => viewSelectedTeamsOkr(event, {}, 'All')}
							/>
						)}
						{teamDetails && teamDetails?.length >= 2 ? (
							[0, 1].map((team: any) => (
								<OKRButton
									key={teamDetails[team]?.teamId}
									className={`team-btn ${teamsOKR?.teamId === teamDetails[team]?.teamId ? 'active' : ''}`}
									text={teamDetails[team].teamName}
									handleClick={(event: any) =>
										viewSelectedTeamsOkr(event, teamDetails[team], teamDetails[team]?.teamName)
									}
								/>
							))
						) : (
							<></>
						)}
					</Box>
					{teamDetails && teamDetails?.length > 2 && (
						<Fragment>
							<Box className='teams-filter-dropdown'>
								<OKRButton icon={<DownFilledArrow />} handleClick={handleToggle} />
							</Box>
							<Popper
								className='popper-menu-list team-list-menu'
								open={openTeamMenu}
								anchorEl={anchorEl}
								placement='bottom-end'
								transition
							>
								{({ TransitionProps }) => (
									<Grow {...TransitionProps}>
										<Paper>
											<ClickAwayListener onClickAway={handleClose}>
												<MenuList id='menu-list-grow'>
													{teamDetails.slice(2, teamDetails.length).map((team: any) => (
														<MenuItem
															key={team?.teamId}
															onClick={(event: any) => viewSelectedTeamsOkr(event, team, team?.teamName)}
														>
															<ListItemAvatar>
																<Avatar
																	style={{
																		backgroundColor: getRandomBackgroundColor(),
																		color: getRandomColor(),
																	}}
																	src={team?.teamLogo}
																>
																	{getUserName({ firstName: '', lastName: '', fullName: team.teamName })}
																</Avatar>
															</ListItemAvatar>
															<ListItemText primary={<Typography variant='h5'>{team.teamName}</Typography>} />
														</MenuItem>
													))}
												</MenuList>
											</ClickAwayListener>
										</Paper>
									</Grow>
								)}
							</Popper>
						</Fragment>
					)}
				</Box>
				<Box className='nudge-message-box'>
					{teamsOKR ? (
						<Box className='nudge-bar'>
							<Typography variant='body2'>
								{`No progress in last 7 days. Take the next few mins to update progress.`}
							</Typography>
						</Box>
					) : (
						teamDetails &&
						teamDetails?.length > 0 && (
							<Box className='nudge-bar'>
								<Typography variant='body2'>
									{`${getAttentionTeamsCount()} items need your attention. Take the next few mins to update progress.`}
								</Typography>
								<OKRButton className='cancel-btn' icon={<CancelIcon />} />
							</Box>
						)
					)}
				</Box>
			</Box>
			{teamsOKR ? (
				teamsOKRDetails && teamsOKRDetails?.myGoalOkrResponses ? (
					<OkrCardDetails
						{...props}
						teamsOKRDetails={teamsOKRDetails}
						teamsOKR={teamsOKR}
						getCardColor={getCardColor}
						getRandomBackgroundColor={getRandomBackgroundColor}
						getRandomColor={getRandomColor}
						redirectToPeoplePage={redirectToPeoplePage}
						handleMenuAction={handleMenuAction}
						getMyTeamOKR={getMyTeamOKR}
					/>
				) : teamsOKRDetails && teamsOKRDetails.length === 0 ? (
					<Box>No Teams Available</Box>
				) : (
					<Box></Box>
				)
			) : (
				<Box className='okr-card-main'>
					{teamDetails && teamDetails?.length > 0 ? (
						teamDetails.map((team: any) => (
							<Card
								onClick={(event: any) => viewSelectedTeamsOkr(event, team, team?.teamName)}
								style={{ cursor: 'pointer' }}
								className='okr-card-data'
								key={team.teamId}
							>
								<CardHeader
									avatar={
										<Avatar
											style={{
												backgroundColor: team?.teamLogo ? 'transparent' : getRandomBackgroundColor(),
												color: team?.teamLogo ? 'transparent' : getRandomColor(),
											}}
											src={team?.teamLogo}
										>
											{getUserName({ firstName: '', lastName: '', fullName: team.teamName })}
										</Avatar>
									}
									action={
										<TeamsPopperMenu
											team={team}
											t={t}
											currentUser={currentUser}
											{...props}
											handleMenuAction={handleMenuAction}
											type={'teams'}
										/>
									}
									title={team.teamName}
									subheader={
										<Typography variant='body2'>
											{`Leader - `}
											<Link
												href='#'
												onClick={(event: any) => {
													event.preventDefault();
													event.stopPropagation();
													redirectToPeoplePage(event, team);
												}}
											>
												{getFullName({
													firstName: team?.leaderDetails?.firstName,
													lastName: team?.leaderDetails?.lastName,
												})}
											</Link>
										</Typography>
									}
								/>
								<CardContent>
									<Box className='obj-progress'>
										<div className={`progress-main disp-flex `}>
											{team?.keyCount && team?.keyCount > 0 ? (
												<Typography
													variant='body2'
													className={`progress-text disp-flex ${getCardColor(team?.progressCode)}`}
												>
													{`${team?.teamScore || 0}% Progress in last 7 Days`}
												</Typography>
											) : (
												<Typography variant='body2' className='progress-text disp-flex'>
													{`OKRs not yet created`}
												</Typography>
											)}
											<Typography variant='body2' className='text-percentage disp-flex'>
												{`${team?.keyCount && team?.keyCount > 0 ? team?.teamScore || 0 : 0}%`}
											</Typography>
										</div>
										<LinearProgress
											className={`linear-slider ${getCardColor(team?.progressCode)}`}
											variant='determinate'
											value={team?.keyCount && team?.keyCount > 0 ? team?.teamScore || 0 : 0}
										/>
										<Typography variant='body2'>{}</Typography>
									</Box>
								</CardContent>
							</Card>
						))
					) : teamDetails && teamDetails.length === 0 ? (
						<Box>No Teams Available</Box>
					) : (
						<Box></Box>
					)}
				</Box>
			)}
			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
