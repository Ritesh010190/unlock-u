import { Avatar, Box, IconButton, Link, List, ListItem, Slider, Typography } from '@material-ui/core';
import * as React from 'react';
import { ProfileIcon, PolygonIcon } from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { getFullName, getRandomBackgroundColor, getRandomColor, getUserName } from '../../../config/utils';
import { TeamsPopperMenu } from './../../OkrAction/TeamsPropperMenu';

export interface TeamOkrRelaxedCardProps {
	isOnHoverTrue?: Boolean;
}

const TeamOkrRelaxedCard: React.FC<TeamOkrRelaxedCardProps> = (props: any) => {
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

	return (
		<React.Fragment>
			<Box className='alignment-teams-card'>
				<Box className='teams-card-top'>
					{teamOkr?.isSourceExist === true && (
						<IconButton className='connect-icon connect-icon-arrow connect-icon-first '>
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
							{getUserName({ firstName: '', lastName: '', fullName: teamOkr?.teamName })}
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

						<Typography variant='h2'>{teamOkr?.teamScore}%</Typography>
					</Box>
					<Box className='team-progress-bar'>
						<Slider
							className={`linear-slider ${getCardColor(teamOkr?.progressCode)}`}
							value={teamOkr?.teamScore}
							aria-label=''
							valueLabelDisplay='off'
							marks={false}
							disabled
						/>
					</Box>
					<Box className='team-okr-count'>
						<List className='card-key-result'>
							<ListItem>
								<Typography variant='body2'>{teamOkr?.objectiveCount} Objectives</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2'>{teamOkr?.keyResultCount} Key Results</Typography>
							</ListItem>
						</List>
						<Box className='team-contributor-count'>
							<ProfileIcon />
							<Typography variant='body2'>{teamOkr?.memberCount}</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default TeamOkrRelaxedCard;
