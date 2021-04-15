import React, { Fragment, useEffect, useState } from 'react';
import { Box, LinearProgress, Link } from '@material-ui/core';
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
import { getUserName } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { OkrPopperMenu } from './OkrPopperMenu';
import { OKRButton } from '../../Common/OKRButton';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';
import { CancelIcon } from '../../../config/svg/Action';
import { setLocalStorageItem } from '../../../services/StorageService';
import { USER_VIEW } from '../../../config/app-url';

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
	const { getMyTeamDetails, userDetail, currentCycleId, year, showApiMsgs, okr, t, currentUser } = props;
	const [teamDetails, setTeamDetails] = useState<any>(null);

	useEffect(() => {
		getTeamDetails();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const getTeamDetails = () => {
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
			})
			.catch((_error: any) => {
				showApiMsgs('There is no Team Okr for the particular EmployeeId.', 'error');
				setTeamDetails([]);
			});
	};

	const getCardColor = (progress: any) => {
		let colorClass = 'grey';
		if (progress) {
			if (progress === '#ffc200') {
				colorClass = 'yellow';
			} else if (progress === '#ff2200') {
				colorClass = 'red';
			} else if (progress === '#60A917') {
				colorClass = 'green';
			}
		}
		return colorClass;
	};
	const redirectToPeoplePage = (event: any, team: any) => {
		const { employeeId } = userDetail;
		const { leaderEmployeeId } = team;
		if (employeeId !== leaderEmployeeId) {
			setLocalStorageItem('currentUser', JSON.stringify(team?.leaderDetails || userDetail));
			props.resetOkr();
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};

	return (
		<Fragment>
			<Box className='okr-tabpanel-actions'>
				<Box className='teams-filter'>
					<Box className='teams-filter-btns'>
						<OKRButton className='all-teams-btn active' text='All' />
						<OKRButton className='team-btn' text='Performance Management' />
						<OKRButton className='team-btn' text='Recruitment' />
					</Box>
					<Box className='teams-filter-dropdown'>
						<OKRButton icon={<DownFilledArrow />} />
					</Box>
				</Box>
				<Box className='nudge-message-box'>
					<Box className='nudge-bar'>
						<Typography variant='body2'>
							2 items need your attention. Take the next few mins to update progress.
						</Typography>
						<OKRButton className='cancel-btn' icon={<CancelIcon />} />
					</Box>
				</Box>
			</Box>
			<Box className='okr-card-main'>
				{teamDetails && teamDetails?.length > 0 ? (
					teamDetails.map((team: any) => (
						<Card className='okr-card-data' key={team.teamId}>
							<CardHeader
								avatar={
									<Avatar
										style={{
											backgroundColor: getRandomBackgroundColor(),
											color: getRandomColor(),
										}}
										src={team?.teamLogo}
									>
										{getUserName({ firstName: '', lastName: '', fullName: team.teamName })}
									</Avatar>
								}
								action={<OkrPopperMenu okr={okr} type={1} t={t} currentUser={currentUser} {...props} />}
								title={team.teamName}
								subheader={
									<Typography variant='body2'>
										{`Leader - `}
										<Link
											href='#'
											onClick={(event: any) => {
												event.preventDefault();
												redirectToPeoplePage(event, team);
											}}
										>
											{team.leaderName}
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
												{`${team?.progress || 0}% Progress in last 7 Days`}
											</Typography>
										) : (
											<Typography variant='body2' className='progress-text disp-flex'>
												{`OKRs not yet created`}
											</Typography>
										)}
										<Typography variant='body2' className='text-percentage disp-flex'>
											{`${team?.keyCount && team?.keyCount > 0 ? team?.progress || 0 : 0}%`}
										</Typography>
									</div>
									<LinearProgress
										className={`linear-slider ${getCardColor(team?.progressCode)}`}
										variant='determinate'
										value={team?.keyCount && team?.keyCount > 0 ? team?.progress || 0 : 0}
									/>
									<Typography variant='body2'>{}</Typography>
								</Box>
							</CardContent>
						</Card>
					))
				) : teamDetails && teamDetails.length === 0 ? (
					<Box>No Teams Available</Box>
				) : (
					<Box>Loading...</Box>
				)}
			</Box>
		</Fragment>
	);
};
