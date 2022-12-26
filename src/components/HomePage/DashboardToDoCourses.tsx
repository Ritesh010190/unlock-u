import React from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import CourseImg from '../../images/course-dummy-img.jpg';

import { PerformReviewRolesIcon, TimeIcon } from '../../config/svg/CommonSvgIcon';

export const DashboardToDoCourses: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='course-list'>
			<List disablePadding>
			<ListItem>
					<Box className='courses-img'>
						<img src={CourseImg} alt='course-img' />
					</Box>
					<Box className='courses-content'>
						<Typography variant='h4'>Id morbi aenean facilisis ut</Typography>
						<Typography variant='h5' className='font-weight-normal'>
							By Steave Jack
						</Typography>
						<Box className='content-bottom'>
							<Box className='courses-status'>
								<Typography variant='h6'>
									<TimeIcon /> 01:15 mins
								</Typography>
								<Typography variant='h6' className='in-lagging-text'>
									<PerformReviewRolesIcon /> In progress
								</Typography>
							</Box>
						</Box>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='courses-img'>
						<img src={CourseImg} alt='course-img' />
					</Box>
					<Box className='courses-content'>
						<Typography variant='h4'>Id morbi aenean facilisis ut</Typography>
						<Typography variant='h5' className='font-weight-normal'>
							By Steave Jack
						</Typography>
						<Box className='content-bottom'>
							<Box className='courses-status'>
								<Typography variant='h6'>
									<TimeIcon /> 01:15 mins
								</Typography>
								<Typography variant='h6' className='in-lagging-text'>
									<PerformReviewRolesIcon /> In progress
								</Typography>
							</Box>
						</Box>
					</Box>
				</ListItem>
			</List>
			{/* <OKRButton className='btn-primary view-all-courses-btn' text={t('viewAllCourses')} /> */}
		</Box>
	);
};
