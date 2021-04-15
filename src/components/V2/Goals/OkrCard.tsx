import React, { useEffect, useState } from 'react';
import { Box, LinearProgress } from '@material-ui/core';
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardContent from '@material-ui/core/CardContent';
import Avatar from '@material-ui/core/Avatar';
import IconButton from '@material-ui/core/IconButton';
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
import MoreVertIcon from '@material-ui/icons/MoreVert';
import { getUserName } from '../../../config/utils';
import { Enums } from '../../../config/enums';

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
	const { getMyTeamDetails, userDetail, currentCycleId, year, showApiMsgs } = props;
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
					setTeamDetails(null);
				}
			})
			.catch((_error: any) => {
				showApiMsgs('There is no Team Okr for the particular EmployeeId.', 'error');
				setTeamDetails(null);
			});
	};

	const getCardColor = (score: number) => {
		let colorClass = 'grey';
		if (score > 0) {
			if (score >= 20 && score <= 30) {
				colorClass = 'yellow';
			} else if (score > 30) {
				colorClass = 'red';
			} else if (score < 20) {
				colorClass = 'green';
			}
		}
		return colorClass;
	};

	return (
		<Box className='okr-card-main'>
			{teamDetails && teamDetails?.length ? (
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
							action={
								<IconButton aria-label='settings'>
									<MoreVertIcon />
								</IconButton>
							}
							title={team.teamName}
							subheader={team.leaderName}
						/>
						<CardContent>
							<Box className='obj-progress'>
								<div className={`progress-main disp-flex `}>
									<Typography
										variant='body2'
										className={`progress-text disp-flex ${getCardColor(team?.progress || 0)}`}
									>
										{`${team?.progress || 0}% Progress in last 7 Days`}
									</Typography>
									<Typography variant='body2' className='text-percentage disp-flex'>
										{`${team?.progress || 0}%`}
									</Typography>
								</div>
								<LinearProgress
									className={`linear-slider ${getCardColor(team?.progress || 0)}`}
									variant='determinate'
									value={team?.progress || 0}
								/>
								<Typography variant='body2'>{}</Typography>
							</Box>
						</CardContent>
					</Card>
				))
			) : (
				<Box>No Teams Available</Box>
			)}
		</Box>
	);
};
