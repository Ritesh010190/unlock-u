import React, { Fragment } from 'react';
import { Box, Avatar, Typography } from '@material-ui/core';
import '../../styles/globalComponents.scss';
import { TeamsPopperMenu } from '../V2/Goals/TeamsPopperMenu';
import { LinkIcon, ProfileIcon } from '../../config/svg/CommonSvg';
import { ProgressUpArrow } from '../../config/svg/ArrowSvg';
import CircularProgress from '../OkrAction/CircularProgress';

export const OKRTabPanelCard: React.FC<any> = (props) => {
	const { teamsOKRDetails, teamsOKR, userDetail, t, currentUser, handleMenuAction } = props;
	return (
		<Fragment>
			<Box className='okr-tabpanel-card'>
				<Box className='okr-tabpanel-card-top'>
					<Box className='user-info-details'>
						<Avatar></Avatar>
						<Box className='user-info-text'>
							<Typography variant='h4'>Beatrix Philipp</Typography>
							<Typography variant='body2'>Director of National Sales</Typography>
							<Typography className='contribution-text' variant='body2'>
								<LinkIcon /> 3 Contributions
							</Typography>
						</Box>
					</Box>
					<Box className='okr-tabpanel-card-actions'>
						<Box className='progressChart'>
							<CircularProgress percentage={80} score='80%' />
						</Box>
						<TeamsPopperMenu
							team={teamsOKRDetails}
							t={t}
							currentUser={currentUser}
							{...props}
							handleMenuAction={handleMenuAction}
						/>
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
									<Typography variant='body2'>2 Objective(s)</Typography>
									<Typography variant='body2'>5 Key Result(s)</Typography>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='direct-reports-bottom'>
					<Box className='teams-tags'>
						<Box className='team-tag recruitment-tag'>
							<Box className='team-tag-text'>
								<Typography variant='body2'>Recruitment</Typography>
							</Box>
							<Box className='team-progress red'>
								<Typography variant='body2'>20%</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='user-count-txt'>
						<ProfileIcon />
						<Typography variant='body2'>5</Typography>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
