import React, { useEffect, useRef } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import CourseImg from '../../images/course-dummy-img.jpg';

import { PerformReviewRolesIcon, TimeIcon } from '../../config/svg/CommonSvgIcon';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../config/utils';
import { getRecommendedCourses } from '../../action/common';
import { BaseUnlockUToken } from '../../config/url';
import Slider from 'react-slick';

export const DashboardRecommendedCourses: React.FC<any> = (props: any) => {
	const dispatch = useDispatch();
	const loginUser = getUserDetails();
	const { t } = useTranslation();

	useEffect(() => {
		let data: any = new FormData();
		data.append('wstoken', BaseUnlockUToken);
		data.append('wsfunction', 'core_user_get_free_or_featured_courses');
		data.append('wsrestformat', 'json');
		data.append('username', 'shivsingh3122@gmail.com');
		data.append('typeflag', 1);
		dispatch(getRecommendedCourses());
	}, []);

	const sliderRef: any = useRef(null);
	const settings = {
		dots: true,
		infinite: false,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		fade: true,
		cssEase: 'linear',
		// nextArrow: <NextArrow />,
		// prevArrow: <PrevArrow />,
		// afterChange: (props: any) => {
		// 	if (props === 0) {
		// 		setSelectedSlider('iKnow');
		// 	}
		// 	setOkrSlide(1);
		// },
		// beforeChange: (props: any) => {
		// 	setOkrSlide(0);
		// },
	};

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

			<Slider {...settings} ref={sliderRef}></Slider>
		</Box>
	);
};
