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
import { RightArrowIcon } from '../../config/svg/ArrowSvg';

export const DashboardRecommendedCourses: React.FC<any> = (props: any) => {
	const { setCoursesDataLoaded } = props;
	const dispatch = useDispatch();
	const loginUser = getUserDetails();
	const { t } = useTranslation();
	const [recommendedCourses, setRecommendedCourses] = useState([]);
	let timeFormat = (n: any) => `0${(n / 60) ^ 0}`.slice(-2) + ':' + ('0' + (n % 60)).slice(-2);

	useEffect(() => {
		getCourses();
	}, []);

	const getCourses = () => {
		let data: any = new FormData();
		data.append('wstoken', BaseUnlockUToken);
		data.append('wsfunction', 'core_user_get_free_or_featured_courses');
		data.append('wsrestformat', 'json');
		data.append('username', loginUser.emailId);
		data.append('typeflag', 0);
		fetch(UnlockUServer, {
			body: data,
			method: 'post',
		})
			.then((res: any) => res.json())
			.then((coursesResponse: any) => {
				if (coursesResponse?.length) {
					setRecommendedCourses(coursesResponse);
					setCoursesDataLoaded(true);
				} else {
					setRecommendedCourses([]);
				}
			});
	};

	function SampleNextArrow(props: any) {
		const { className, style, onClick } = props;
		return <OKRButton icon={<RightArrowIcon />} className={className} handleClick={onClick} />;
	}

	function SamplePrevArrow(props: any) {
		const { className, style, onClick } = props;
		return <OKRButton icon={<RightArrowIcon />} className={className} handleClick={onClick} />;
	}
	const settings = {
		dots: false,
		infinite: true,
		speed: 500,
		slidesToShow: 2,
		slidesToScroll: 2,
		cssEase: 'linear',
		nextArrow: <SampleNextArrow />,
		prevArrow: <SamplePrevArrow />,
	};

	const handleViewCourse = (e: any, courseLink: any) => {
		window.open(courseLink, '_blank');
	};

	return (
		<>
			{recommendedCourses && recommendedCourses.length > 0 && (
				<Box className='course-list'>
					<Slider {...settings}>
						{recommendedCourses.map((course: any, index: any) => (
							<Box key={index} className='slider-row'>
								<Box className='slider-row-inner'>
									<Box className='courses-img'>
										<img src={course.image_path} alt={course.fullname} />
									</Box>
									<Box className='courses-content'>
										<Box className='content-top'>
											<Typography variant='h4'>{course.fullname}</Typography>
											{course.content_description.length > 150 ? (
												<Typography variant='h5' className='font-weight-normal'>
													{course.content_description.substring(0, 150)}...
												</Typography>
											) : (
												<Typography variant='h5' className='font-weight-normal'>
													{course.content_description}
												</Typography>
											)}
										</Box>
										<Box className='content-bottom'>
											<Box className='courses-status'>
												<Typography variant='h6'>
													{course.content_duration > 0 && (
														<>
															<TimeIcon />
															{course.content_duration ? `${timeFormat(course.content_duration)} mins` : ''}
														</>
													)}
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
								</Box>
							</Box>
						))}
					</Slider>
				</Box>
			)}
		</>
	);
};
