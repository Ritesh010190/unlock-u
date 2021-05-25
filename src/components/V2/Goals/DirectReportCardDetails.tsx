import React, { Fragment } from 'react';
import { Box, Link, Slider, Avatar, Typography } from '@material-ui/core';
import '../Dashboard/style.scss';
import { setLocalStorageItem } from '../../../services/StorageService';
import { USER_VIEW, HOME } from '../../../config/app-url';
import { TeamsPopperMenu } from './TeamsPopperMenu';
import { LinkIcon, ProfileIcon } from '../../../config/svg/CommonSvg';
import { ProgressUpArrow } from '../../../config/svg/ArrowSvg';
import CircularProgress from '../../OkrAction/CircularProgress';

export const DirectReportCardDetails: React.FC<any> = (props) => {
	const { teamsOKRDetails, teamsOKR, userDetail, t, currentUser, handleMenuAction } = props;

	const redirectToPeoplePage = (event: any, _team: any) => {
		event.preventDefault();
		event.stopPropagation();
		const { employeeId } = userDetail;
		if (employeeId !== teamsOKR?.leaderDetails?.employeeId) {
			setLocalStorageItem('currentUser', JSON.stringify(teamsOKR?.leaderDetails || userDetail));
			// setting redirect url for dashboard teamsOkr tab
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: HOME,
					tabToOpen: 'TEAMSOKR',
					teamDetails: true,
				})
			);
			props.resetOkr();
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};

	return (
		<Fragment>
			<Box className='okr-card-main'>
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
				<Box className='okr-tabpanel-card'>
					<Box className='okr-tabpanel-card-top'>
						<Box className='user-info-details'>
							<Avatar></Avatar>
							<Box className='user-info-text'>
								<Typography variant='h4'>Franz-Josef Holzenkamp</Typography>
								<Typography variant='body2'>Industrial Sales Representative</Typography>
								<Typography className='contribution-text' variant='body2'>
									<LinkIcon /> 3 Contributions
								</Typography>
							</Box>
						</Box>
						<Box className='okr-tabpanel-card-actions'>
							<Box className='progressChart'>
								<CircularProgress percentage={35} />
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
							<Box className='team-tag performance-tag'>
								<Box className='team-tag-text'>
									<Typography variant='body2'>Performance M</Typography>
								</Box>
								<Box className='team-progress red'>
									<Typography variant='body2'>20%</Typography>
								</Box>
							</Box>
						</Box>
						<Box className='user-count-txt'>
							<ProfileIcon />
							<Typography variant='body2'>2</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='okr-tabpanel-card'>
					<Box className='okr-tabpanel-card-top'>
						<Box className='user-info-details'>
							<Avatar></Avatar>
							<Box className='user-info-text'>
								<Typography variant='h4'>Heike Hänsel</Typography>
								<Typography variant='body2'>Business Development Manager</Typography>
								<Typography className='contribution-text' variant='body2'>
									<LinkIcon /> 5 Contributions
								</Typography>
							</Box>
						</Box>
						<Box className='okr-tabpanel-card-actions'>
							<Box className='progressChart'>
								<CircularProgress percentage={42} />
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
								<Typography variant='body2' className='progress-not-started'>
									0% Progress in last 7 Days
								</Typography>
								<Box className='tabpanel-okr-counts'>
									<Box className='okr-counts-text'>
										<Typography variant='body2'>5 Objective(s)</Typography>
										<Typography variant='body2'>3 Key Result(s)</Typography>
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
							<Typography variant='body2'>11</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
