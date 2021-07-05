import { Avatar, Box, IconButton, Link, List, ListItem, Slider, Typography } from '@material-ui/core';
import * as React from 'react';
import { ProfileIcon, PolygonIcon } from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import {
	getFullName,
	getOkrProgressDetails,
	getRandomBackgroundColor,
	getRandomColor,
	getUserName,
} from '../../../config/utils';
import { TeamsPopperMenu } from '../../OkrAction/TeamsPropperMenu';
import CircularProgress from '../../OkrAction/CircularProgress';
import { ALIGNMENTMAPS, USER_VIEW } from '../../../config/app-url';
import { setLocalStorageItem } from '../../../services/StorageService';

export interface TeamOkrCardProps {
	isOnHoverTrue?: Boolean;
}

const TeamOkrCard: React.FC<TeamOkrCardProps> = (props: any) => {
	const { data, t, currentUser } = props;
	const teamOkr = data.data;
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
	const { color } = getOkrProgressDetails({
		value: teamOkr?.teamScore,
		dueDate: teamOkr?.dueDate,
	});

	const redirectViewOkr = async (employeeId: NumberConstructor) => {
		props.resetOkr();
		const data = 'empId=' + employeeId;
		const resp = await props.getUserById(data);
		if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
			if (resp.data.entity) {
				setLocalStorageItem('currentUser', JSON.stringify(resp.data.entity));
			}
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: ALIGNMENTMAPS,
					tabToOpen: 'TEAMSOKR',
				})
			);
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};

	return (
		<React.Fragment>
			<Box
				className={`okr-tabpanel-card alignment-teams-card ${
					props.tabFilter === 'compact'
						? 'alignment-teams-compact-card'
						: props.tabFilter === 'ultracompact'
						? 'okr-tabpanel-ultracompact-card'
						: ''
				}`}
			>
				<Box className='okr-tabpanel-card-top'>
					{/*{teamOkr?.isSourceExist === true && (
						<IconButton className='connect-icon connect-icon-arrow connect-icon-first '>
							<RightArrowIcon />
						</IconButton>
					)}
					{teamOkr?.isContributorExist === true && (
						<IconButton className='connect-icon connect-icon-arrow right-arrow'>
							<RightArrowIcon />
						</IconButton>
					)}*/}
					<Box className='user-info-details'>
						<Avatar
							src={teamOkr?.teamLogo}
							style={{
								backgroundColor: teamOkr?.teamLogo ? 'transparent' : getRandomBackgroundColor(),
								color: teamOkr?.teamLogo ? 'transparent' : getRandomColor(),
							}}
						>
							{getUserName({ firstName: '', lastName: '', fullName: teamOkr?.teamName })}
						</Avatar>
						<Box className='user-info-text'>
							<Typography variant='h4'>{teamOkr?.teamName}</Typography>
							{props.tabFilter !== 'ultracompact' && (
								<Typography variant='body2'>
									{`Leader - `}
									<Link
										href='#'
										onClick={(event: any) => {
											event.preventDefault();
											event.stopPropagation();
											redirectViewOkr(teamOkr?.leaderDetails?.employeeId);
										}}
									>
										{getFullName({
											firstName: teamOkr?.leaderDetails?.firstName,
											lastName: teamOkr?.leaderDetails?.lastName,
										})}
									</Link>
								</Typography>
							)}
						</Box>
					</Box>
					<Box className='okr-tabpanel-card-actions'>
						{props.tabFilter === 'compact' ? (
							<Box className='progressChart'>
								<CircularProgress
									percentage={teamOkr?.teamScore}
									score={teamOkr?.teamScore}
									dueDate={teamOkr?.dueDate}
								/>
							</Box>
						) : props.tabFilter === 'ultracompact' ? (
							<Box className='progressText'>
								<Typography variant='body1' style={{ color: color }}>
									{teamOkr?.teamScore}%
								</Typography>
							</Box>
						) : (
							<></>
						)}
						<TeamsPopperMenu
							team={teamOkr}
							t={t}
							currentUser={currentUser}
							{...props}
							type={'teams'}
							poperPlacement={'bottom-start'}
							isLocked={props.listOkrResult && props.listOkrResult.isLocked}
						/>
					</Box>
				</Box>
				{props.tabFilter !== 'ultracompact' && (
					<Box className='okr-tabpanel-card-bottom'>
						<Box className='user-progress-text'>
							{teamOkr?.teamScore === 0 ? (
								<Typography variant='body2' className='progress-not-started'>
									{teamOkr?.teamScore || 0}% Progress in last 7 Days
								</Typography>
							) : teamOkr?.teamScore > 0 ? (
								<Typography variant='body2' className='progress-started'>
									<PolygonIcon />
									{`${teamOkr?.teamScore || 0}% Progress in last 7 Days`}
								</Typography>
							) : (
								<Typography variant='body2'>{`OKRs not yet created`}</Typography>
							)}
							{props.tabFilter !== 'compact' && <Typography variant='h2'>{teamOkr?.teamScore}%</Typography>}
						</Box>
						{props.tabFilter === 'relaxed' && (
							<React.Fragment>
								<Box className='user-progress-bar'>
									<Slider
										className={`linear-slider ${getCardColor(teamOkr?.progressCode)}`}
										value={teamOkr?.teamScore}
										aria-label=''
										valueLabelDisplay='off'
										marks={false}
										disabled
									/>
								</Box>
								<Box className='tabpanel-okr-counts'>
									<Box className='okr-counts-text'>
										<Typography variant='body2'>{`${teamOkr?.objectiveCount || 0} Objective(s)`}</Typography>
										<Typography variant='body2'>{`${teamOkr?.keyResultCount || 0} Key Result(s)`}</Typography>
									</Box>
									<Box className='user-count-txt'>
										<ProfileIcon />
										<Typography variant='body2'>{teamOkr?.memberCount || 0}</Typography>
									</Box>
								</Box>
							</React.Fragment>
						)}
					</Box>
				)}
			</Box>
		</React.Fragment>
	);
};

export default TeamOkrCard;
