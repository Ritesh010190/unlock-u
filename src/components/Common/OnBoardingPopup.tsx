import React, { useState, Fragment, useEffect } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import Modal from '@material-ui/core/Modal';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import author from '../../images/avatar.svg';
import { OKRButton } from './OKRButton';

export const OnBoardingPopup: React.FC<any> = (props) => {
	const [open, setOpen] = useState<Boolean>(true);

	const handleCloseBoard = () => {
		setOpen(false);
	};
	const settings = {
		dots: true,
		infinite: false,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		fade: true,
		cssEase: 'linear',
	};
	return (
		<Fragment>
			<Modal
				aria-labelledby='simple-modal-title'
				aria-describedby='simple-modal-description'
				open={true}
				onClose={handleCloseBoard}
				className='onboarding-popup'
			>
				<div className='onboarding-popup-inner'>
					<Slider {...settings}>
						<Box className='slide-wrap'>
							<Box className='slide-content'>
								<Typography variant='h3'>Hi Natalie,</Typography>
								<Typography variant='body1'>
									<strong>I welcome you to Unlock:OKR.</strong>
								</Typography>
								<Typography variant='body1'>
									I am the CEO of the organization and I will help you to create and align yourself to your
									organizational Objectives.
								</Typography>
								<Typography variant='body1' className='top-space'>
									<strong>Let's start with the basics.</strong>
								</Typography>
								<Typography variant='body1'>
									<strong>Have you heard about OKRs(Objectives & Key Results)?</strong>
								</Typography>
								<Box className='button-wrap'>
									<OKRButton className='button-blue-border' text='Yes, I know!' />
									<OKRButton className='button-blue-border' text='No, Let’s explore' />
								</Box>
							</Box>
							<Box className='slide-image'>
								<img src={author} alt='Srirajaa' />
							</Box>
						</Box>
						<div>
							<h3>2</h3>
						</div>
						<div>
							<h3>3</h3>
						</div>
					</Slider>
				</div>
			</Modal>
		</Fragment>
	);
};
