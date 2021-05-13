import { Avatar, Box, IconButton, Link, Typography } from '@material-ui/core';
import * as React from 'react';
import { KebabIcon, PolygonIcon } from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OKRButton } from '../../Common/OKRButton';
import { getFullName, getRandomBackgroundColor, getRandomColor, getUserName } from '../../../config/utils';
import CircularProgress from '../../OkrAction/CircularProgress';

export interface TeamOkrCompactCardProps {
	isOnHoverTrue?: Boolean;
}

const TeamOkrCompactCard: React.FC<TeamOkrCompactCardProps> = (props: any) => {
	const { data } = props;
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
	return (
		<React.Fragment>
			<Box className='alignment-teams-card alignment-teams-compact-card'>
				<Box className='teams-card-top'>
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
					<Box className='teams-info-details'>
						<Avatar
							src={teamOkr?.teamLogo}
							style={{
								backgroundColor: teamOkr?.teamLogo ? 'transparent' : getRandomBackgroundColor(),
								color: teamOkr?.teamLogo ? 'transparent' : getRandomColor(),
							}}
						>
							{getUserName({ firstName: '', lastName: '', fullName: teamOkr.teamName })}
						</Avatar>
						<Box className='team-info-text'>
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
					<Box className='teams-card-actions'>
						<Box className='progressChart'>
							<CircularProgress percentage={teamOkr?.teamScore} score={teamOkr?.teamScore} dueDate={teamOkr?.dueDate} />
						</Box>
						<OKRButton className='kebab-icon' icon={<KebabIcon />} />
					</Box>
				</Box>
				<Box className='teams-card-bottom'>
					<Box className='team-progress-text'>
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
