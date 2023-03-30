import React, { useState, Fragment, useRef, useEffect } from 'react';
import { Box, Link, List, ListItem, Typography } from '@material-ui/core';
import Modal from '@material-ui/core/Modal';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import author from '../../images/avatar.svg';
import wavehand from '../../images/waving-hand.svg';
import { OKRButton } from './OKRButton';
import slideOne from '../../images/onboarding-slide1.svg';
import slideTwo from '../../images/onboarding-slide2.svg';
import slideThree from '../../images/onboarding-slide3.svg';
import slideFour from '../../images/onboarding-slide4.svg';
import slideFive from '../../images/onboarding-slide5.svg';
import slideSix from '../../images/onboarding-slide6.svg';
import slideSeven from '../../images/onboarding-slide7.svg';
import slideEight from '../../images/onboarding-slide8.svg';
import videoPlaceholdar1 from '../../images/video-placeholdar-image1.svg';
import videoPlaceholdar2 from '../../images/video-placeholdar-image2.svg';
import OKRFlag from '../../images/okrFlag.svg';
import krFlag from '../../images/krFlag.svg';
import { DirectionArrowKr, DirectionArrowObj } from '../../config/svg/CommonSvg';
import { getUserDetails } from '../../config/utils';
import { VideoViewer } from './VideoViwer';
import { Enums } from '../../config/enums';
import { TourBand } from './TourBand';
import { removeLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { HOME } from '../../config/app-url';

export const OnBoardingPopup: React.FC<any> = (props) => {
	const isGuidedTourShow = process.env.REACT_APP_ISGUIDEDTOURSHOW;
	const [openOnboarding, setOpenOnboarding] = useState<boolean>(false);
	const [selectedSlider, setSelectedSlider] = useState<string>('iKnow');
	const [okrSlide, setOkrSlide] = useState<number>(0);
	const [openVideo, setOpenVideo] = useState(false);
	const [openTourBand, setOpenTourBand] = useState(false);
	const [openTourBandText, setOpenTourBandText] = useState(false);
	const [showTourBand, setShowTourBand] = useState(false);
	const [videoId, setvideoId] = useState<string>('Rpa_S0d-yJ0');
	const [actionType, setActionType] = useState('');

	const userDetail = getUserDetails();
	const sliderRef: any = useRef(null);

	useEffect(() => {
		if (
			props.listOkrSuccess === 'success' &&
			props.listOkrResult &&
			!props.listOkrResult.isLocked &&
			props.currentRoute === HOME &&
			props.dashboardCurrentTab === 0
		) {
			setShowTourBand(true);
		} else {
			setShowTourBand(false);
		}
	}, [props.listOkrResult, props.listOkrSuccess, props.currentRoute, props.dashboardCurrentTab]);

	const scrollTo = () => {
		let element = document.getElementById('dashboard');
		if (element) {
			let eleHeight = element!.offsetHeight;
			let topPos = element!.offsetTop;
			let finalPos = topPos + eleHeight;
			//topPos = topPos ? topPos - 50 : 0;

			setTimeout(function () {
				window.scroll({ top: finalPos - 120, left: 0, behavior: 'smooth' });
			}, 500);
		}
	};

	const handleCloseGuideMe = () => {
		const activePanel = props.activeOnboardingPanel;
		setLocalStorageItem('showCallouts', true);
		props.updateCalloutPanel('');
		removeLocalStorageItem('krDrawercalloutDone');
		removeLocalStorageItem('memberListDrawercalloutDone');
		removeLocalStorageItem('assignTargetDrawercalloutDone');
		removeLocalStorageItem('krContributorDrawercalloutDone');
		removeLocalStorageItem('okrDrawercalloutDone');
		removeLocalStorageItem('createOkrcalloutDone');

		setTimeout(() => {
			if (activePanel) {
				props.updateCalloutPanel(activePanel);
			} else {
				props.updateCalloutPanel('createOkr');
			}
		}, 500);
		setOpenOnboarding(false);

		if (activePanel === '' || activePanel === 'createOkr') {
			let addBtn = document.getElementById('obj-header');
			addBtn?.classList.add('guided-btn');
			if (document.getElementById('dashboard')) {
				scrollTo();
			} else {
				setTimeout(function () {
					window.scroll({ top: 150, left: 0, behavior: 'smooth' });
				}, 500);
			}
			setTimeout(() => {
				addBtn?.classList.remove('guided-btn');
				scrollTo();
				window.scroll({ top: document.documentElement.scrollTop + 2, left: 0, behavior: 'smooth' });
				props.showAddGoalForm(true);
			}, 2000);
		}
	};

	const handleClose = () => {
		handleCloseBoard('ready');
		setLocalStorageItem('showCallouts', true);
		props.updateCalloutPanel('createOkr');
	};
	const handleCloseBoard = async (type: any) => {
		setOpenOnboarding(false);
		let actionType = 0;
		setActionType(type);
		if (type === 'skip') {
			//skip API Call
			setOpenTourBand(true);
			actionType = Enums.skipOnboardingAction;
		} else if (type === 'ready') {
			//ready API Call
			actionType = Enums.readyOnboardingAction;
		}
		const response = await props.updateOnboarding({ actionType: actionType, employeeId: userDetail.employeeId });
		if (response.data && response.data.status === 200) {
			//Call Update Onboarding Count
			if (response.data.entity.employeeId) {
				props.updateOnboardingCount({
					skipCount: response.data.entity.skipCount,
					readyCount: response.data.entity.readyCount,
				});
			} else {
				props.updateOnboardingCount({
					skipCount: 3,
					readyCount: 3,
				});
			}
		}
		if (type === 'ready') {
			let addBtn = document.getElementById('obj-header');
			addBtn?.classList.add('guided-btn');
			if (document.getElementById('dashboard')) {
				scrollTo();
			} else {
				setTimeout(function () {
					window.scroll({ top: 150, left: 0, behavior: 'smooth' });
				}, 500);
			}
			setTimeout(() => {
				addBtn?.classList.remove('guided-btn');
				scrollTo();
				window.scroll({ top: document.documentElement.scrollTop + 2, left: 0, behavior: 'smooth' });
				props.showAddGoalForm(true);
			}, 2000);
		}
	};
	useEffect(() => {
		if (openTourBand) {
			setTimeout(() => {
				setOpenTourBand(false);
			}, 3000);
			setTimeout(() => {
				setOpenTourBandText(true);
			}, 3500);
		}
		if (openTourBandText) {
			setTimeout(() => {
				setOpenTourBandText(false);
			}, 1500);
		}
		//	return () => {
		//	clearTimeout(timeout);
		//};
	});

	function NextArrow(props: any) {
		const { className, onClick, currentSlide } = props;
		return (
			<>
				{currentSlide >= 1 ? (
					<div className={className} onClick={onClick}>
						Next
					</div>
				) : (
					<></>
				)}
			</>
		);
	}

	function PrevArrow(props: any) {
		const { className, onClick } = props;
		return (
			<div className={className} onClick={onClick}>
				Prev
			</div>
		);
	}

	const settings = {
		dots: true,
		infinite: false,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		fade: true,
		cssEase: 'linear',
		nextArrow: <NextArrow />,
		prevArrow: <PrevArrow />,
		afterChange: (props: any) => {
			if (props === 0) {
				setSelectedSlider('iKnow');
			}
			setOkrSlide(1);
		},
		beforeChange: (props: any) => {
			setOkrSlide(0);
		},
	};

	useEffect(() => {
		if (
			props.listOkrSuccess === 'success' &&
			actionType === '' &&
			props.listOkrResult &&
			!props.listOkrResult.isLocked &&
			props.onboardingCount &&
			props.onboardingCount.data &&
			parseInt(props.onboardingCount.data.readyCount) + parseInt(props.onboardingCount.data.skipCount) < 2
		) {
			setOpenOnboarding(true);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.onboardingCount, props.listOkrSuccess, actionType]);

	return (
		<Fragment>
			{openVideo && <VideoViewer setOpenVideo={setOpenVideo} videoId={videoId} {...props} />}
			<Modal
				aria-labelledby='simple-modal-title'
				aria-describedby='simple-modal-description'
				open={openOnboarding}
				className='onboarding-popup'
			>
				<div className='onboarding-popup-inner'>
					<Link className='skip-btn' onClick={() => handleCloseBoard('skip')}>
						Skip
					</Link>
					<Slider {...settings} ref={sliderRef}>
						<Box className='slide-row'>
							<Box
								className='slide-wrap'
								style={{ backgroundImage: `url(${slideOne})`, backgroundRepeat: 'no-repeat' }}
							>
								<Box className='slide-wrap-inner'>
									<Box className='slide-content'>
										<Typography variant='h3'>
											Hi {userDetail.firstName},
											<img src={wavehand} alt='wavehand' />
										</Typography>
										<Typography variant='body1'>
											<strong>I welcome you to Unlock:Talent.</strong>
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
											<OKRButton
												className='button-blue-border'
												text='Yes, I know!'
												handleClick={() => {
													setSelectedSlider('iKnow');
													sliderRef?.current?.slickNext();
												}}
											/>
											<OKRButton
												className='button-blue-border'
												text='No, Let’s explore'
												handleClick={() => {
													setSelectedSlider('letsExplore');
													sliderRef?.current?.slickNext();
												}}
											/>
										</Box>
									</Box>
									<Box className='slide-image'>
										<img src={author} alt='author' />
									</Box>
								</Box>
							</Box>
						</Box>
						{selectedSlider === 'iKnow' && (
							<Box className='slide-row'>
								<Box
									className='slide-wrap slide-column-half'
									style={{ backgroundImage: `url(${slideTwo})`, backgroundRepeat: 'no-repeat' }}
								>
									<Box className='slide-wrap-inner'>
										<Box className='slide-content'>
											<Typography variant='body1'>
												<strong>Wonderful!</strong>
											</Typography>
											<Typography variant='body1'>Let me share with you some best practices on OKRs.</Typography>
											<Typography variant='body1' className='top-space'>
												Thinking of goals and ways to achieve them isn’t always easy.
											</Typography>
										</Box>
										<Box className='slide-video'>
											<Box
												className='slide-video-inner'
												onClick={() => {
													setOpenVideo(true);
													setvideoId('Rpa_S0d-yJ0');
												}}
											>
												<Box className='video-icon'></Box>
												<img src={videoPlaceholdar1} alt='author' />
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						)}
						{selectedSlider === 'iKnow' && (
							<Box className='slide-row'>
								<Box
									className='slide-wrap slide-column-half'
									style={{ backgroundImage: `url(${slideThree})`, backgroundRepeat: 'no-repeat' }}
								>
									<Box className='slide-wrap-inner'>
										<Box className='slide-content'>
											<Typography variant='body1'>
												<strong>Wonderful!</strong>
											</Typography>
											<Typography variant='body1'>Let me share with you some best practices on OKRs.</Typography>
											<Typography variant='body1' className='top-space'>
												Thinking of goals and ways to achieve them isn’t always easy.
											</Typography>
											<Box className='styled-text'>
												<Typography>Message from CEO’s Desk</Typography>
											</Box>
										</Box>
										<Box className='slide-video'>
											<Box
												className='slide-video-inner'
												onClick={() => {
													setOpenVideo(true);
													setvideoId('L4N1q4RNi9I');
												}}
											>
												<Box className='video-icon'></Box>
												<img src={videoPlaceholdar2} alt='author' />
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						)}
						{selectedSlider === 'iKnow' && (
							<Box className='slide-row'>
								<Box
									className='slide-wrap ready-slide '
									style={{ backgroundImage: `url(${slideFour})`, backgroundRepeat: 'no-repeat' }}
								>
									<Box className='slide-wrap-inner'>
										<Box className='slide-content'>
											<Typography variant='body1'>
												Now let me take you to your working space where you can
												<strong> Create your OKRs.</strong>
											</Typography>
											<Box className='button-wrap'>
												<OKRButton className='button-blue-border' text='I’m ready!' handleClick={handleClose} />
											</Box>
										</Box>
										<Box className='slide-image'>
											<img src={author} alt='author' />
										</Box>
									</Box>
								</Box>
							</Box>
						)}

						{selectedSlider === 'letsExplore' && (
							<Box className='slide-row'>
								<Box
									className='slide-wrap sample-example'
									style={{ backgroundImage: `url(${slideFive})`, backgroundRepeat: 'no-repeat' }}
								>
									<Box className='slide-wrap-inner'>
										<Box className='slide-content'>
											<Typography variant='body1'>Let's explore together!</Typography>
											<Typography variant='body1'>
												I will guide you through a step by step process to understand and create your first set of OKRs.
											</Typography>
											<Typography variant='body1' className='top-space'>
												<strong>Objectives</strong> are your big, ambitions goals.
											</Typography>
											<Typography variant='body1'>
												<strong>Key Results</strong> are how you want to achieve and measure the achievement of an
												objectives.
											</Typography>
											<Box className='button-wrap'>
												<OKRButton
													className='button-blue-border'
													text='Some Examples'
													handleClick={() => {
														sliderRef?.current?.slickNext();
													}}
												/>
											</Box>
										</Box>
										<Box className='slide-image'>
											<img src={author} alt='author' />
										</Box>
									</Box>
								</Box>
							</Box>
						)}
						{selectedSlider === 'letsExplore' && (
							<Box className='slide-row'>
								<Box
									className='slide-wrap okr-list-slide'
									style={{ backgroundImage: `url(${slideSix})`, backgroundRepeat: 'no-repeat' }}
								>
									<Box className='slide-wrap-inner'>
										<Box className='slide-content'>
											<Typography variant='h4'>
												Here are <strong>some of the examples:</strong>
											</Typography>

											<List component='ul' className='okr-list'>
												{okrSlide === 1 && (
													<ListItem className={okrSlide === 1 ? `slide1-active` : ''}>
														<Typography className='subTitle fade' variant='body1' component='div'>
															<strong>For Operations group:</strong>
														</Typography>
														<Box className='obj-title'>
															<Box className='obj-title-wrap fade'>
																<img src={OKRFlag} alt={'Okr flag'} />
																<Typography variant='body1' component='div'>
																	Improve our IT and Infrastructure
																</Typography>
															</Box>
															<Box className='objective-arrow fade'>
																<DirectionArrowObj />
																<Typography>Objective</Typography>
															</Box>
														</Box>
														<Box className='kr-arrow fade'>
															<DirectionArrowKr />
															<Typography variant='body1' component='div'>
																Key Result
															</Typography>
														</Box>
														<List component='ul' className='keyresult-list fade'>
															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Improve inhouse IT services satisfaction by 15 points</Typography>
																</Box>
															</ListItem>

															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Lower cloud backup time by 6 hours</Typography>
																</Box>
															</ListItem>

															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Reduce systems downtime from 3% to 0.1%</Typography>
																</Box>
															</ListItem>
														</List>
														<Box className='button-wrap fade'>
															<OKRButton
																className='btn-link more-btn'
																text='More'
																handleClick={() => setOkrSlide(okrSlide + 1)}
															/>
														</Box>
													</ListItem>
												)}
												{okrSlide === 2 && (
													<ListItem className={okrSlide === 2 ? `slide2-active` : ''}>
														<Typography className='subTitle fade' variant='body1' component='div'>
															<strong>For Product Management group:</strong>
														</Typography>
														<Box className='obj-title '>
															<Box className='obj-title-wrap fade'>
																<img src={OKRFlag} alt={'Okr flag'} />
																<Typography variant='body1' component='div'>
																	Grow revenue per customer
																</Typography>
															</Box>
															<Box className='objective-arrow fade'>
																<DirectionArrowObj />
																<Typography>Objective</Typography>
															</Box>
														</Box>
														<Box className='kr-arrow fade'>
															<DirectionArrowKr />
															<Typography variant='body1' component='div'>
																Key Result
															</Typography>
														</Box>
														<List component='ul' className='keyresult-list fade'>
															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Improve LTV from $4,300 to $6,100</Typography>
																</Box>
															</ListItem>

															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Improve UpSell/CrossSelll revenue from 14% to 18%</Typography>
																</Box>
															</ListItem>

															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Reduce churn to below 11%</Typography>
																</Box>
															</ListItem>
														</List>
														<Box className='button-wrap fade'>
															<OKRButton
																className='btn-link back-arrow'
																text='Back'
																handleClick={() => setOkrSlide(okrSlide - 1)}
															/>

															<OKRButton
																className='btn-link more-btn'
																text='More'
																handleClick={() => setOkrSlide(okrSlide + 1)}
															/>
														</Box>
													</ListItem>
												)}
												{okrSlide === 3 && (
													<ListItem className={okrSlide === 3 ? `slide3-active` : ''}>
														<Typography className='subTitle fade' variant='body1' component='div'>
															<strong>For Sales group:</strong>
														</Typography>
														<Box className='obj-title '>
															<Box className='obj-title-wrap fade'>
																<img src={OKRFlag} alt={'Okr flag'} />
																<Typography variant='body1' component='div'>
																	Grow our corporate global business
																</Typography>
															</Box>
															<Box className='objective-arrow fade'>
																<DirectionArrowObj />
																<Typography>Objective</Typography>
															</Box>
														</Box>
														<Box className='kr-arrow fade'>
															<DirectionArrowKr />
															<Typography variant='body1' component='div'>
																Key Result
															</Typography>
														</Box>
														<List component='ul' className='keyresult-list fade'>
															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Achieve $100 Million in company global sales</Typography>
																</Box>
															</ListItem>

															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>Achieve 100% year-to-year sales growth</Typography>
																</Box>
															</ListItem>

															<ListItem>
																<Box>
																	<img src={krFlag} alt='kr flag' />
																	<Typography>
																		Reduce annual expenditure by 5% for the current fiscal vs previous
																	</Typography>
																</Box>
															</ListItem>
														</List>
														<Box className='button-wrap fade'>
															<OKRButton
																className='btn-link back-arrow'
																text='Back'
																handleClick={() => setOkrSlide(okrSlide - 1)}
															/>

															<OKRButton
																className='btn-link back-btn'
																text='Back'
																handleClick={() => setOkrSlide(okrSlide - 1)}
															/>
														</Box>
													</ListItem>
												)}
											</List>
										</Box>
									</Box>
								</Box>
							</Box>
						)}
						{selectedSlider === 'letsExplore' && (
							<Box className='slide-row'>
								<Box
									className='slide-wrap slide-column-half'
									style={{ backgroundImage: `url(${slideSeven})`, backgroundRepeat: 'no-repeat' }}
								>
									<Box className='slide-wrap-inner'>
										<Box className='slide-content'>
											<Typography variant='body1'>
												<strong>Wonderful!</strong>
											</Typography>
											<Typography variant='body1'>Let me share with you some best practices on OKRs.</Typography>
											<Typography variant='body1' className='top-space'>
												Thinking of goals and ways to achieve them isn’t always easy.
											</Typography>
											<Box className='styled-text'>
												<Typography>Message from CEO’s Desk</Typography>
											</Box>
										</Box>
										<Box className='slide-video'>
											<Box
												className='slide-video-inner'
												onClick={() => {
													setOpenVideo(true);
													setvideoId('rQ6OcIPsktI');
												}}
											>
												<Box className='video-icon'></Box>
												<img src={videoPlaceholdar2} alt='author' />
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						)}
						{selectedSlider === 'letsExplore' && (
							<Box className='slide-row'>
								<Box
									className='slide-wrap ready-slide '
									style={{ backgroundImage: `url(${slideEight})`, backgroundRepeat: 'no-repeat' }}
								>
									<Box className='slide-wrap-inner'>
										<Box className='slide-content'>
											<Typography variant='body1'>Great!</Typography>
											<Typography variant='body1'>
												<strong>Now, let’s create your first OKR.</strong>
											</Typography>
											<Box className='button-wrap'>
												<OKRButton className='button-blue-border' text='I’m ready!' handleClick={handleClose} />
											</Box>
										</Box>
										<Box className='slide-image'>
											<img src={author} alt='author' />
										</Box>
									</Box>
								</Box>
							</Box>
						)}
					</Slider>
				</div>
			</Modal>
			{/* {isGuidedTourShow === 'true' && (
				<TourBand
					openTourBand={openTourBand}
					showTourBand={showTourBand}
					openTourBandText={openTourBandText}
					handleClose={handleCloseGuideMe}
					{...props}
				/>
			)} */}
		</Fragment>
	);
};
