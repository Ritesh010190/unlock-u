import React, { useEffect, useState } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import CourseImg from '../../images/course-dummy-img.jpg';

import { PerformReviewRolesIcon, TimeIcon } from '../../config/svg/CommonSvgIcon';
import { BaseUnlockUToken, UnlockUServer } from '../../config/url';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { getUserDetails } from '../../config/utils';
import moment from 'moment';

export const DashboardToDoCourses: React.FC<any> = (props: any) => {
	const { setTrendingCoursesLoaded } = props;
	const { t } = useTranslation();
	const [trendingCourses, setTrendingCourses] = useState([]);
	const loginUser = getUserDetails();
	let timeFormat = (n: any) => `0${(n / 60) ^ 0}`.slice(-2) + ':' + ('0' + (n % 60)).slice(-2);
	useEffect(() => {
		getTrendingCourses();
	}, []);

	const getTrendingCourses = () => {
		let data: any = new FormData();
		data.append('wstoken', BaseUnlockUToken);
		data.append('wsfunction', 'core_user_get_trending_courses');
		data.append('wsrestformat', 'json');
		data.append('username', loginUser.emailId);
		//used fetch because of cors error
		fetch(UnlockUServer, {
			body: data,
			method: 'post',
		})
			.then((res: any) => res.json())
			.then((coursesResponse: any) => {
				if (coursesResponse?.length) {
					setTrendingCoursesLoaded(true);
					setTrendingCourses(coursesResponse);
				} else {
					setTrendingCourses([]);
				}
			});
	};

	const handleViewCourse = (e: any, courseLink: any) => {
		window.open(courseLink, '_blank');
	};

	const formatInDate = (timeStamp: any) => {
		return moment.unix(timeStamp).format('MMMM D, YYYY');
	};

	return (
		<Box className='course-list'>
			<List disablePadding>
				{trendingCourses &&
					trendingCourses.length > 0 &&
					trendingCourses.map((course: any, index: number) => (
						<ListItem>
							<Box className='courses-img'>
								<img src={course.image_path} alt='course-img' />
							</Box>
							<Box className='courses-content'>
								<Typography variant='h4'>{course.fullname}</Typography>
								<Box className='content-bottom'>
									<Box className='courses-status'>
										{course.batch_startdate ? (
											<Typography variant='h6'>
												<TimeIcon /> {formatInDate(course.batch_startdate)} /{' '}
												{course.content_duration ? `${timeFormat(course.content_duration)} mins` : ''}
											</Typography>
										) : (
											<>
												{course.content_duration > 0 && (
													<Typography variant='h6'>
														<TimeIcon /> {course.content_duration ? `${timeFormat(course.content_duration)} mins` : ''}
													</Typography>
												)}
											</>
										)}
										<OKRButton
											handleClick={(e) => handleViewCourse(e, course.redirect_link)}
											className='btn-link view-course-btn'
											icon={<BackArrow />}
											text={'View Course'}
										/>
										{/* <Typography variant='h6' className='in-lagging-text'>
											<Box onClick={(e) => handleViewCourse(e, course.redirect_link)}>View Course</Box>
										</Typography> */}
									</Box>
								</Box>
							</Box>
						</ListItem>
					))}
			</List>
			{/* <OKRButton className='btn-primary view-all-courses-btn' text={t('viewAllCourses')} /> */}
		</Box>
	);
};
