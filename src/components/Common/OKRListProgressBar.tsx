import React, { useState, useEffect } from 'react';
import {
	Avatar,
	Badge,
	Box,
	ClickAwayListener,
	Collapse,
	Fade,
	Grow,
	InputAdornment,
	Paper,
	Popper,
	Slide,
	Slider,
	TextField,
	Typography,
	Zoom,
} from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { LeftArrow, RightArrowIcon } from '../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';
import { KebabIcon } from '../../config/svg/CommonSvg';
import { CancelIcon, TickIcon } from '../../config/svg/Action';

export const OKRListProgressBar: React.FC<any> = (props) => {
	//const { setOpenProgressDetail, openProgressDetail, setAnchorEl, anchorEl } = props;
	const { t } = useTranslation();
	const [openProgressDetail, setOpenProgressDetail] = useState(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const handleToggle = (e: any) => {
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenProgressDetail((previousOpen: any) => !previousOpen);
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenProgressDetail(false);
	};
	return (
		<Box className='okr-list-progressbar'>
			<div
				className={`okr-list-progressbar-inner ${openProgressDetail ? 'progressbar-active' : ''}`}
				onClick={handleToggle}
			>
				<Box className='okr-list-progress-head'>
					<Box className='contributor-avatar-section'>
						<Badge color='primary' badgeContent={<Typography component='span'>+5</Typography>}>
							<Avatar>SG</Avatar>
						</Badge>
					</Box>
					<Box className='progress-bar-section'>
						<Box className='kr-progress-top'>
							<Typography variant='h6'>$ 0</Typography>
							{openProgressDetail ? (
								<Typography variant='h6' className='full-format'>
									$ 5,000,000
								</Typography>
							) : (
								<Typography variant='h6'>$ 5M</Typography>
							)}
						</Box>
						<Box className='progress-slider'>
							<Slider
								aria-label={'MyGoalProgressSlider'}
								//style={{ color }}
								value={0}
								valueLabelDisplay='off'
								marks={false}
								step={10}
							/>
							<Box className='progress-info'>
								<Typography variant='h2'>
									0<sup>%</sup>
								</Typography>
							</Box>
						</Box>
						<Box className='kr-progress-bottom'>
							{openProgressDetail ? <></> : <Typography variant='h6'>3 days ago</Typography>}
							{openProgressDetail ? <Typography variant='h6'>$ 5,000,000</Typography> : <></>}
						</Box>
					</Box>
					<Box className='progress-accordion-arrow'>
						<OKRButton className='accordion-icon' icon={<LeftArrow />} />
					</Box>
				</Box>
			</div>
			{openProgressDetail && (
				<Popper
					open={openProgressDetail}
					anchorEl={anchorEl}
					placement='bottom'
					transition
					className={`popper-okr-progress-bar`}
					modifiers={{
						preventOverflow: {
							enabled: false,
							boundariesElement: window,
						},

						flip: {
							enabled: false, // true by default
						},
					}}
					id={`kr-popper-`}
					container={anchorEl}
				>
					{({ TransitionProps }) => (
						<Fade {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handleClose}>
									<Box className='progress-contributor-list'>
										<Box className='progress-contributor-row progress-parent-row'>
											<Box className='progress-contributor-left'>
												<Box className='progress-contributor-info'>
													<Box className='user-info'>
														<Box className='user-img'>
															<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																SG
															</Avatar>
														</Box>
														<Box className='user-info-details'>
															<Typography variant='body1' className='user-name'>
																Smrita Gupta
															</Typography>
															<Typography className='parent-chip'>Parent</Typography>
														</Box>
													</Box>
												</Box>
												<Box className='progress-contributor-progress'>
													<Box className='progress-contributor-progress-inner'>
														<Box className='popup-progress-box'>
															<Box className='popup-progress-track'>
																<Box className='popup-progress-value'>
																	<Typography variant='h6'>$ 0</Typography>
																	<Typography variant='h6'>$ 2,500,000</Typography>
																</Box>
																<Box className='popup-progress-rail'>
																	<Slider
																		aria-label={t('MyGoalProgressSlider')}
																		//style={{ color }}

																		//value={progressValue}
																		min={0}
																		max={100}
																		className={'show-blue-slider'}
																	/>
																</Box>
															</Box>
															<Typography variant='h6'>{'67'}%</Typography>
														</Box>
														<Box className='progress-input-area'>
															<Box className='progress-input-box'>
																<TextField
																	placeholder={'100.00'}
																	//value={scoreInNumber}
																	inputProps={{
																		//	maxLength: Enums.MAX_LENGTH_CURRENT_TARGET,
																		inputType: 'numberFieldProgress',
																	}}
																	onChange={(e: any) => {
																		//handleFieldChange(e.target.value);
																	}}
																	name='percentage'
																	InputProps={{
																		//	inputComponent: NumberFormatComponent,
																		startAdornment: <InputAdornment position='start'>%</InputAdornment>,
																	}}
																/>
																<Box className='textfield-action-btn'>
																	<OKRButton className='cancel-btn' id={'cancel-btn'} icon={<CancelIcon />} />
																	<OKRButton className='save-btn' id={'save-btn'} icon={<TickIcon />} />
																</Box>
															</Box>
															<Box className='progress-link-icon'></Box>
														</Box>
													</Box>
													<Box className='progress-kebab-icon'></Box>
												</Box>
											</Box>
											<Box className='progress-contributor-right'>
												<Typography variant='h5'>30%</Typography>
											</Box>
										</Box>
										<Box className='progress-contributor-row contributor-list-info'>
											<Box className='progress-contributor-left'>
												<Box className='progress-contributor-info'>
													<Box className='user-info'>
														<Box className='user-img'>
															<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																SG
															</Avatar>
														</Box>
														<Box className='user-info-details'>
															<Typography variant='body1' className='user-name'>
																Smrita Gupta
															</Typography>
														</Box>
													</Box>
												</Box>
												<Box className='progress-contributor-progress'>
													<Box className='progress-contributor-progress-inner'>
														<Box className='popup-progress-box'>
															<Box className='popup-progress-track'>
																<Box className='popup-progress-value'>
																	<Typography variant='h6'>$ 0</Typography>
																	<Typography variant='h6'>$ 2,500,000</Typography>
																</Box>
																<Box className='popup-progress-rail'>
																	<Slider
																		aria-label={t('MyGoalProgressSlider')}
																		//style={{ color }}

																		//value={progressValue}
																		min={0}
																		max={100}
																		className={'show-blue-slider'}
																	/>
																</Box>
															</Box>
															<Typography variant='h6'>{'67'}%</Typography>
														</Box>
														<Box className='progress-input-area'>
															<Box className='popup-progress-value-bottom'>
																<Typography variant='h6'>$ 2,500,000</Typography>
															</Box>
															<Box className='progress-link-icon'></Box>
														</Box>
													</Box>
													<Box className='progress-kebab-icon'>
														<OKRButton className={'more-btn'} title={'More Action'} icon={<KebabIcon />} />
													</Box>
												</Box>
											</Box>
											<Box className='progress-contributor-right'>
												<Typography variant='h5'>30%</Typography>
											</Box>
										</Box>
									</Box>
								</ClickAwayListener>
							</Paper>
						</Fade>
					)}
				</Popper>
			)}
		</Box>
	);
};
