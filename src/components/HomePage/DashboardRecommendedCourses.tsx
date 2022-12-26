import React from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import CourseImg from '../../images/course-dummy-img.jpg';

import { PerformReviewRolesIcon, TimeIcon } from '../../config/svg/CommonSvgIcon';
import { BackArrow } from '../../config/svg/GlobalSvg';

export const DashboardRecommendedCourses: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='course-list'>
			<List disablePadding>
				<ListItem>
					<Box className='courses-img'>
						<img src={CourseImg} alt='course-img' />
					</Box>
					<Box className='courses-content'>
						<Box className='content-top'>
							<Typography variant='h4'>Suspendisse quis aliquet praesent sit in blandit proin sed.</Typography>
							<Typography variant='h5' className='font-weight-normal'>
								Nibh in amet in integer etiam magna et nam natoque. Ante lectus risus aenean felis enim.
							</Typography>
						</Box>
						<Box className='content-bottom'>
							<Box className='courses-status'>
								<Typography variant='h6'>
									<TimeIcon /> 01:15 mins
								</Typography>
							</Box>
							<OKRButton className='btn-link view-course-btn' icon={<BackArrow />} text={'View Course'} />
						</Box>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='courses-img'>
						<img src={CourseImg} alt='course-img' />
					</Box>
					<Box className='courses-content'>
						<Box className='content-top'>
							<Typography variant='h4'>Suspendisse quis aliquet praesent sit in blandit proin sed.</Typography>
							<Typography variant='h5' className='font-weight-normal'>
								Nibh in amet in integer etiam magna et nam natoque. Ante lectus risus aenean felis enim.
							</Typography>
						</Box>
						<Box className='content-bottom'>
							<Box className='courses-status'>
								<Typography variant='h6'>
									<TimeIcon /> 01:15 mins
								</Typography>
							</Box>
							<OKRButton className='btn-link view-course-btn' icon={<BackArrow />} text={t('viewCourse')} />
						</Box>
					</Box>
				</ListItem>
			</List>
		</Box>
	);
};
