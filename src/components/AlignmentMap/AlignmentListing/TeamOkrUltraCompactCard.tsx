import { Avatar, Box, IconButton, Typography } from '@material-ui/core';
import * as React from 'react';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import {
	getFullName,
	getOkrProgressDetails,
	getRandomBackgroundColor,
	getRandomColor,
	getUserName,
} from '../../../config/utils';
import { TeamsPopperMenu } from '../../OkrAction/TeamsPropperMenu';

export interface TeamOkrCompactCardProps {
	isOnHoverTrue?: Boolean;
}

const TeamOkrUltraCompactCard: React.FC<TeamOkrCompactCardProps> = (props: any) => {
	const { data, currentUser } = props;
	const teamOkr = data.data;
	const { color } = getOkrProgressDetails({
		value: teamOkr?.teamScore,
		dueDate: teamOkr?.dueDate,
	});
	return (
		<React.Fragment>
			<Box className='okr-tabpanel-card alignment-teams-card alignment-teams-ultracompact-card'>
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
						</Box>
					</Box>
					<Box className='okr-tabpanel-card-actions'>
						<Box className='progressText'>
							<Typography variant='body1' style={{ color: color }}>
								{teamOkr?.teamScore}%
							</Typography>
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
			</Box>
		</React.Fragment>
	);
};

export default TeamOkrUltraCompactCard;
