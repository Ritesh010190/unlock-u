import { Avatar, Box, IconButton, Link, Typography } from '@material-ui/core';
import * as React from 'react';
import { PolygonIcon } from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { getFullName, getRandomBackgroundColor, getRandomColor, getUserName } from '../../../config/utils';
import CircularProgress from '../../OkrAction/CircularProgress';
import { TeamsPopperMenu } from '../../OkrAction/TeamsPropperMenu';

export interface TeamOkrCompactCardProps {
	isOnHoverTrue?: Boolean;
}

const TeamOkrCompactCard: React.FC<TeamOkrCompactCardProps> = (props: any) => {
	const { data, currentUser } = props;
	const teamOkr = data.data;

	return (
		<React.Fragment>
			<Box className='okr-tabpanel-card alignment-teams-card alignment-teams-compact-card'>
				<Box className='okr-tabpanel-card-top'>
					{teamOkr?.isSourceExist === true && (
						<IconButton className='connect-icon connect-icon-arrow connect-icon-first'>
							<RightArrowIcon />
						</IconButton>
					)}
					{teamOkr?.isContributorExist === true && (
						<IconButton className='connect-icon connect-icon-arrow right-arrow'>
							<RightArrowIcon />
						</IconButton>
					)}
					<Box className='user-info-details'>
						<Avatar
							src={teamOkr?.teamLogo}
							style={{
								backgroundColor: teamOkr?.teamLogo ? 'transparent' : getRandomBackgroundColor(),
								color: teamOkr?.teamLogo ? 'transparent' : getRandomColor(),
							}}
						>
							{getUserName({ firstName: '', lastName: '', fullName: teamOkr.teamName })}
						</Avatar>
						<Box className='user-info-text'>
							<Typography variant='h4'>{teamOkr?.teamName}</Typography>
							<Typography variant='body2'>
								{`Leader - `}
								<Link href='#'>
									{getFullName({
										firstName: teamOkr?.leaderDetails?.firstName,
										lastName: teamOkr?.leaderDetails?.lastName,
									})}
								</Link>
							</Typography>
						</Box>
					</Box>
					<Box className='okr-tabpanel-card-actions'>
						<Box className='progressChart'>
							<CircularProgress percentage={teamOkr?.teamScore} score={teamOkr?.teamScore} dueDate={teamOkr?.dueDate} />
						</Box>
						<TeamsPopperMenu
							team={teamOkr}
							t={props.t}
							currentUser={currentUser}
							{...props}
							type={'teams'}
							poperPlacement={'bottom-start'}
							isLocked={props.listOkrResult && props.listOkrResult.isLocked}
						/>
					</Box>
				</Box>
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
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default TeamOkrCompactCard;
