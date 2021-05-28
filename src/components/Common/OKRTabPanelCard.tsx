import React, { Fragment } from 'react';
import { Box, Avatar, Typography } from '@material-ui/core';
import '../../styles/globalComponents.scss';
import { TeamsPopperMenu } from '../V2/Goals/TeamsPopperMenu';
import { KebabIcon, LinkIcon, ProfileIcon } from '../../config/svg/CommonSvg';
import { ProgressUpArrow } from '../../config/svg/ArrowSvg';
import CircularProgress from '../OkrAction/CircularProgress';
import { OKRButton } from './OKRButton';
import { getUserName } from '../../config/utils';

export const OKRTabPanelCard: React.FC<any> = (props) => {
	const { data, userDetail, t, currentUser } = props;
	const directData = data.data;
	return (
		<Fragment>
			<Box className='okr-tabpanel-card'>
				<Box className='okr-tabpanel-card-top'>
					<Box className='user-info-details'>
						{directData?.imagePath ? (
							<Avatar
								className='avatar-default'
								alt={`${directData?.firstName} ${directData?.lastName}`}
								src={directData?.imagePath}
							/>
						) : (
							<Avatar className='avatar-default'>
								{getUserName({
									firstName: directData?.firstName,
									lastName: directData?.lastName,
									fullName: directData?.fullname,
								})}
							</Avatar>
						)}

						<Box className='user-info-text'>
							<Typography variant='h4'>
								{directData?.firstName}
								{directData?.lastName}
							</Typography>
							<Typography variant='body2'>{directData?.designation}</Typography>
							<Typography className='contribution-text' variant='body2'>
								<LinkIcon /> {directData?.contributions} Contributions
							</Typography>
						</Box>
					</Box>
					<Box className='okr-tabpanel-card-actions'>
						<Box className='progressChart'>
							<CircularProgress percentage={directData?.score} score={directData?.score} />
						</Box>
						<OKRButton className='kebab-icon' icon={<KebabIcon />} />
					</Box>
				</Box>
				<Box className='okr-tabpanel-card-bottom'>
					<Box className='user-progress-text'>
						<Box>
							<Typography variant='body2' className='progress-started'>
								<ProgressUpArrow />
								2% last 7 Days
							</Typography>
							<Box className='tabpanel-okr-counts'>
								<Box className='okr-counts-text'>
									<Typography variant='body2'>{directData?.objectivesCount} Objective(s)</Typography>
									<Typography variant='body2'>{directData?.keyResultCount} Key Result(s)</Typography>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='direct-reports-bottom'>
					<Box className='teams-tags'>
						<Box className='team-tag recruitment-tag'>
							<Box className='team-tag-text'>
								{directData?.organizationName.length > 10 ? (
									<Typography variant='body2'>{directData?.organizationName.substring(0, 10)}...</Typography>
								) : (
									<Typography variant='body2'>{directData?.organizationName}</Typography>
								)}
							</Box>
							<Box className='team-progress red'>
								<Typography variant='body2'>{directData?.progress}%</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='user-count-txt'>
						<ProfileIcon />
						<Typography variant='body2'>{directData?.contributorsCount}</Typography>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
