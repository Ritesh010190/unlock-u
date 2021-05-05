import { Avatar, Box, IconButton, Link, List, ListItem, Slider, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, KebabIcon, ProfileIcon } from '../../../config/svg/CommonSvg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OKRButton } from '../../Common/OKRButton';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { AlignmentOkrListPopover } from '../../Common/AlignmentOkrListPopover';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { getUserName } from '../../../config/utils';

export interface TeamOkrRelaxedCardProps {
	isOnHoverTrue?: Boolean;
}

const TeamOkrRelaxedCard: React.FC<TeamOkrRelaxedCardProps> = (props: any) => {
	const { currentUser, data, handleDeleteOkr, t } = props;

	return (
		<React.Fragment>
			<Box className='teams-card'>
				<Box className='teams-card-top'>
					<Box className='teams-info-details'>
						<Avatar>SM</Avatar>
						<Box className='team-info-text'>
							<Typography variant='h4'>Learning & Development</Typography>
							<Typography variant='body2'>
								{`Leader - `}
								<Link href='#'>Natalie Smith</Link>
							</Typography>
						</Box>
					</Box>
					<Box className='teams-card-actions'>
						<OKRButton className='kebab-icon' icon={<KebabIcon />} />
					</Box>
				</Box>
				<Box className='teams-card-bottom'>
					<Box className='team-progress-text'>
						<Typography variant='body2'>{`OKRs not yet created`}</Typography>

						<Typography variant='h2'>{`0%`}</Typography>
					</Box>
					<Box className='team-progress-bar'>
						<Slider
							className={`linear-slider`}
							value={0}
							aria-label=''
							valueLabelDisplay='off'
							marks={false}
							disabled
						/>
					</Box>
					<Box>
						<List className='card-key-result'>
							<ListItem>
								<Typography variant='body2'>{data?.data.objectiveCount} Objective</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2'>{data?.data.keyResultCount} Key Result</Typography>
							</ListItem>
						</List>
						<Box>
							<ProfileIcon />
							<Typography variant='body2'>{'12'}</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default TeamOkrRelaxedCard;
