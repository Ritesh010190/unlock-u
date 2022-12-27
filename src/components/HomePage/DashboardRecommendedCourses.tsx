import React, { useEffect, useRef, useState } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import CourseImg from '../../images/course-dummy-img.jpg';
import { PerformReviewRolesIcon, TimeIcon } from '../../config/svg/CommonSvgIcon';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../config/utils';
import { getRecommendedCourses } from '../../action/common';
import { BaseUnlockUToken, UnlockUServer } from '../../config/url';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export const DashboardRecommendedCourses: React.FC<any> = (props: any) => {
	const dispatch = useDispatch();
	const loginUser = getUserDetails();
	const { t } = useTranslation();
	const [recommendedCourses, setRecommendedCourses] = useState([]);

	useEffect(() => {
		getCourses();
	}, []);

	const getCourses = () => {
		let data: any = new FormData();
		data.append('wstoken', BaseUnlockUToken);
		data.append('wsfunction', 'core_user_get_free_or_featured_courses');
		data.append('wsrestformat', 'json');
		data.append('username', 'shivsingh3122@gmail.com');
		data.append('typeflag', 1);
		fetch(UnlockUServer, {
			body: data,
			method: 'post',
		})
			.then((res: any) => res.json())
			.then((coursesResponse: any) => {
				if (coursesResponse?.length) {
					setRecommendedCourses(coursesResponse);
				} else {
					setRecommendedCourses([]);
				}
			});
	};

	const settings = {
		dots: false,
		infinite: true,
		speed: 500,
		slidesToShow: 2,
		slidesToScroll: 2,
		cssEase: 'linear',
	};

	const handleViewCourse = (e: any, courseLink: any) => {
		window.open(courseLink, '_blank');
	};

	return (
		<Box className='course-list'>
			<List disablePadding>
				{recommendedCourses && recommendedCourses.length > 0 && (
					<Slider {...settings}>
						{recommendedCourses.map((course: any, index: any) => (
							<ListItem key={index}>
								<Box className='courses-img'>
									<img src={course.image_path} alt={course.fullname} />
								</Box>
								<Box className='courses-content'>
									<Box className='content-top'>
										<Typography variant='h4'>{course.fullname}</Typography>
										<Typography variant='h5' className='font-weight-normal'>
											{course.content_description}
										</Typography>
									</Box>
									<Box className='content-bottom'>
										<Box className='courses-status'>
											<Typography variant='h6'>
												{/* <TimeIcon /> 01:15 mins */}
												<TimeIcon /> {course.content_duration}
											</Typography>
										</Box>
										<OKRButton
											handleClick={(e) => handleViewCourse(e, course.course_link)}
											className='btn-link view-course-btn'
											icon={<BackArrow />}
											text={'View Course'}
										/>
									</Box>
								</Box>
							</ListItem>
						))}
					</Slider>
				)}
				{/* <ListItem>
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
				</ListItem> */}
			</List>
		</Box>
	);
};
