import React from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { getUserDetails } from '../../config/utils';
import '../../styles/pages/landing/landing-page.scss';
import { RecognizeBadges } from '../Common/RecognizeBadges';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { CheckinWidget } from './CheckinWidget';
import Rockstar from '../../images/rockstar.svg';
import TeamPlayer from '../../images/team-player.svg';
import ThankYou from '../../images/thank-you.svg';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import { DashboardMyProgress } from './DashboardMyProgress';
import { DashboardPillerBox } from './DashboardPillerBox';
import { FinalAssessmentIcon, RequestColorIcon } from '../../config/svg/AssessmentSvg';

const Home: React.FC<any> = (props: any) => {
	const userDetail: any = getUserDetails();
	const { t } = useTranslation();
	return (
		<>
			<Box className='page-subheader page-subheader-home'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						{/* <Box className='page-subheader-title'>
							<Typography variant='h2'>{`Welcome, ${userDetail?.firstName} ${userDetail?.lastName}`}</Typography>
						</Box> */}
					</Box>
					<Box className='page-subheader-right'></Box>
				</Box>
			</Box>
			<Box className='landing-container pad-container'>
				<Box className='landing-subheader'>
					<Box className='landing-subheader-left'>
						<Typography variant='h2'>{`Welcome, ${userDetail?.firstName} ${userDetail?.lastName}`}</Typography>
						<Typography>We are happy to see you again.</Typography>
					</Box>
					<Box className='landing-subheader-right'>
						{/* <Box className='badge-list'>
							<RecognizeBadges {...props} icon={Rockstar} text={'Rockstar'} />
							<RecognizeBadges {...props} icon={TeamPlayer} text={'Thank you'} />
							<RecognizeBadges {...props} icon={ThankYou} text={'Team Player'} />
							<Box className='recognize-badge-box recognize-badge-view-all'>
								<OKRButton className={'btn-link'} text={t('viewAll')} />
							</Box>
						</Box> */}
					</Box>
				</Box>
				<Box className='landing-page-box landing-page-row-1 landing-page-row'>
					<Box className='landing-progress-section white-box'>
						<DashboardMyProgress {...props} />
					</Box>
					<Box className='landing-checkin-section'>
						<CheckinWidget {...props} />
					</Box>
				</Box>
				<Box className='landing-page-row landing-page-row-2'>
					<DashboardPillerBox
						icon={<RequestColorIcon />}
						mainHead={'Feedback Request'}
						subHead={'Pending'}
						description={'Count of feedbacks requested but not replied yet.'}
					/>
					<DashboardPillerBox
						icon={<RequestColorIcon />}
						mainHead={'1on1'}
						subHead={'Pending'}
						description={'Count of 1on1 requested but not completed yet.'}
					/>
					<DashboardPillerBox
						icon={<RequestColorIcon />}
						mainHead={'Tasks Left This Week'}
						subHead={'<Date>'}
						description={'Count of weekly tasks yet to be completed. '}
					/>
					<DashboardPillerBox
						icon={<FinalAssessmentIcon />}
						mainHead={'Final Assessment pending'}
						subHead={'<Date>'}
						description={'Review helps you identify potential areas of improvement'}
						bgColor={'white-color'}
					/>
				</Box>
			</Box>
		</>
	);
};

const mapStateToProps = (state: any) => {
	return {
		ingredients: state.ingredients,
	};
};

export default withRouter(connect(mapStateToProps, {})(Home));
