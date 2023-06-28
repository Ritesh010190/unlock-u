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
	Tooltip,
	ListItem,
	List,
	ListItemText,
	IconButton,
	Chip,
} from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { AlignNewArrow, LeftArrow, RightArrowIcon } from '../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';
import { ClapIcon, ConversationIcon, KebabIcon } from '../../config/svg/CommonSvg';
import { CancelIcon, TickIcon } from '../../config/svg/Action';
import { CreateOKRIcon } from '../../config/svg/MyGoalSvg';
import clapAnim from '../../images/clapAnim.svg';
import { AnimatedIcon } from './AnimatedIcon';

export const OKRListProgressBar: React.FC<any> = (props) => {
	//const { setOpenProgressDetail, openProgressDetail, setAnchorEl, anchorEl } = props;
	const { t } = useTranslation();
	const [openProgressDetail, setOpenProgressDetail] = useState(false);
	const [anchorEl, setAnchorEl] = useState(null);

	const [openPopperMenu, setOpenPopperMenu] = useState(false);
	const [anchorElPopperMenu, setAnchorElPopperMenu] = useState(null);

	const handleToggle = (e: any) => {
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenProgressDetail((previousOpen: any) => !previousOpen);
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpenProgressDetail(false);
	};

	const handleMenuClick = (e: any) => {
		setAnchorElPopperMenu(anchorElPopperMenu ? null : e.currentTarget);
		setOpenPopperMenu((previousOpen: any) => !previousOpen);
	};
	const handleMenuClose = (event: any) => {
		setAnchorElPopperMenu(null);
		setOpenPopperMenu(false);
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
									<>
										{/* progress contributor list code start here */}
										<Box className='progress-contributor-list'>
											<Box className='assign-align-user-info'>
												<Chip
													avatar={<Avatar src={''}>SG</Avatar>}
													label={
														<>
															<Tooltip title={t('Smrita Gupta')} arrow>
																<span>Smrita Gupta</span>
															</Tooltip>
														</>
													}
													className='chip-avatar'
												/>
												<Typography className='parent-chip'>{t('parentLabel')}</Typography>
											</Box>
											{/* parent row start */}
											{/* progress-not-set class when target not set */}
											<Box className='progress-contributor-row progress-parent-row'>
												<Box className='progress-contributor-left'>
													<Box className='progress-contributor-info'>
														<Box className='user-info'>
															<Box className='user-img'>
																<Tooltip title={t('selfAligned')} arrow>
																	<Box className='arrow-icon'>
																		<AlignNewArrow />
																	</Box>
																</Tooltip>
																<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																	SG
																</Avatar>
															</Box>
															<Box className='user-info-details'>
																<Tooltip title={'Smrita Gupta'} arrow>
																	<Typography variant='body1' className='user-name'>
																		Smrita Gupta
																	</Typography>
																</Tooltip>
																<Typography className='parent-chip'>{t('parentLabel')}</Typography>
																<Box className='kr-clap-icon'>
																	<Tooltip
																		arrow
																		title={
																			<>
																				{t('sendPraiseTooltip')} <br /> {`User Name`}
																			</>
																		}
																	>
																		<IconButton>
																			<ClapIcon />
																		</IconButton>
																	</Tooltip>
																	{/* <Tooltip
																	arrow
																	title={
																		<>
																			{t('praiseSentTooltip')} <br /> {`User Name`}
																		</>
																	}
																>
																	<IconButton>
																		<AnimatedIcon
																			className=''
																			width='26'
																			type='image/svg+xml'
																			alt={t('clap')}
																			imagePath={clapAnim}
																		/>
																	</IconButton>
																</Tooltip> */}
																</Box>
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

														{/* Target not set */}
														{/* <Box className='progress-contributor-progress-inner'>
														<Box className='popup-progress-box'>
															<Box className='popup-progress-track'>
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
															<Typography variant='h6'>--</Typography>
														</Box>
														<Box className='progress-input-area'>
															<Box className='popup-progress-value-bottom'>
																<Typography variant='h6'>Target not set</Typography>
															</Box>
														</Box>
													</Box> */}
														<Box className='progress-kebab-icon'></Box>
													</Box>
												</Box>
												<Box className='progress-contributor-right'>
													<Typography variant='h5'>30%</Typography>
												</Box>
											</Box>
											{/* parent row end */}

											{/* parent row not set target start */}
											<Box className='progress-contributor-row progress-parent-row progress-not-set'>
												<Box className='progress-contributor-left'>
													<Box className='progress-contributor-info'>
														<Box className='user-info'>
															<Box className='user-img'>
																<Tooltip title={t('selfAligned')} arrow>
																	<Box className='arrow-icon'>
																		<AlignNewArrow />
																	</Box>
																</Tooltip>
																<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																	SG
																</Avatar>
															</Box>
															<Box className='user-info-details'>
																<Tooltip title={'Smrita Gupta'} arrow>
																	<Typography variant='body1' className='user-name'>
																		Smrita Gupta
																	</Typography>
																</Tooltip>
																<Typography className='parent-chip'>{t('parentLabel')}</Typography>
																{/* <Box className='kr-clap-icon'>
																<Tooltip
																	arrow
																	title={
																		<>
																			{t('sendPraiseTooltip')} <br /> {`User Name`}
																		</>
																	}
																>
																	<IconButton>
																		<ClapIcon />
																	</IconButton>
																</Tooltip>
																<Tooltip
																	arrow
																	title={
																		<>
																			{t('praiseSentTooltip')} <br /> {`User Name`}
																		</>
																	}
																>
																	<IconButton>
																		<AnimatedIcon
																			className=''
																			width='26'
																			type='image/svg+xml'
																			alt={t('clap')}
																			imagePath={clapAnim}
																		/>
																	</IconButton>
																</Tooltip>
															</Box> */}
															</Box>
														</Box>
													</Box>
													<Box className='progress-contributor-progress'>
														<Box className='progress-contributor-progress-inner'>
															<Box className='popup-progress-box'>
																<Box className='popup-progress-track'>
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
																<Typography variant='h6'>--</Typography>
															</Box>
															<Box className='progress-input-area'>
																<Box className='popup-progress-value-bottom'>
																	<Typography variant='h6'>Target not set</Typography>
																</Box>
															</Box>
														</Box>
														<Box className='progress-kebab-icon'></Box>
													</Box>
												</Box>
												<Box className='progress-contributor-right'>
													<Typography variant='h5'>30%</Typography>
												</Box>
											</Box>
											{/* parent row not set target  end */}

											{/* contributor row start */}
											<Box className='progress-contributor-row contributor-list-info'>
												<Box className='progress-contributor-left'>
													<Box className='progress-contributor-info'>
														<Box className='user-info'>
															<Box className='user-img'>
																<Tooltip title={t('givenByYou')} arrow>
																	<Box className='arrow-icon assign-arrow-icon'>
																		<AlignNewArrow />
																	</Box>
																</Tooltip>
																<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																	SG
																</Avatar>
															</Box>
															<Box className='user-info-details'>
																<Tooltip title={'Smrita Gupta'} arrow>
																	<Typography variant='body1' className='user-name'>
																		Smrita Gupta
																	</Typography>
																</Tooltip>
																<Box className='kr-clap-icon'>
																	<Tooltip
																		arrow
																		title={
																			<>
																				{t('sendPraiseTooltip')} <br /> {`User Name`}
																			</>
																		}
																	>
																		<IconButton>
																			<ClapIcon />
																		</IconButton>
																	</Tooltip>
																	{/* <Tooltip
																	arrow
																	title={
																		<>
																			{t('praiseSentTooltip')} <br /> {`User Name`}
																		</>
																	}
																>
																	<IconButton>
																		<AnimatedIcon
																			className=''
																			width='26'
																			type='image/svg+xml'
																			alt={t('clap')}
																			imagePath={clapAnim}
																		/>
																	</IconButton>
																</Tooltip> */}
																</Box>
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
															<OKRButton
																className={'more-btn'}
																title={t('moreActionsLevel')}
																icon={<KebabIcon />}
																handleClick={handleMenuClick}
																tooltipPlacement={'top'}
															/>
														</Box>
													</Box>
												</Box>
												<Box className='progress-contributor-right'>
													<Typography variant='h5'>30%</Typography>
												</Box>
											</Box>
											{/* contributor row end */}
											{/* contributor row start */}
											<Box className='progress-contributor-row contributor-list-info'>
												<Box className='progress-contributor-left'>
													<Box className='progress-contributor-info'>
														<Box className='user-info'>
															<Box className='user-img'>
																<Tooltip title={t('givenByYou')} arrow>
																	<Box className='arrow-icon assign-arrow-icon'>
																		<AlignNewArrow />
																	</Box>
																</Tooltip>
																<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																	SG
																</Avatar>
															</Box>
															<Box className='user-info-details'>
																<Tooltip title={'Smrita Gupta'} arrow>
																	<Typography variant='body1' className='user-name'>
																		Smrita Gupta
																	</Typography>
																</Tooltip>
																<Box className='kr-clap-icon'>
																	<Tooltip
																		arrow
																		title={
																			<>
																				{t('sendPraiseTooltip')} <br /> {`User Name`}
																			</>
																		}
																	>
																		<IconButton>
																			<ClapIcon />
																		</IconButton>
																	</Tooltip>
																	{/* <Tooltip
																	arrow
																	title={
																		<>
																			{t('praiseSentTooltip')} <br /> {`User Name`}
																		</>
																	}
																>
																	<IconButton>
																		<AnimatedIcon
																			className=''
																			width='26'
																			type='image/svg+xml'
																			alt={t('clap')}
																			imagePath={clapAnim}
																		/>
																	</IconButton>
																</Tooltip> */}
																</Box>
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
															<OKRButton
																className={'more-btn'}
																title={t('moreActionsLevel')}
																icon={<KebabIcon />}
																handleClick={handleMenuClick}
															/>
														</Box>
													</Box>
												</Box>
												<Box className='progress-contributor-right'>
													<Typography variant='h5'>30%</Typography>
												</Box>
											</Box>
											{/* contributor row end */}
										</Box>
										{/* progress contributor list code start here */}

										{/* Group progress target code start here */}
										<Box className='group-progress-block'>
											<Box className='group-progress-top'>
												<Box className='group-progress-left'>
													<Typography>Group Progress</Typography>
												</Box>
												<Box className='group-progress-right'>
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
												</Box>
											</Box>
											<Box className='group-progress-bottom'></Box>
										</Box>
										{/* Group progress target code end here */}
									</>
								</ClickAwayListener>
							</Paper>
						</Fade>
					)}
				</Popper>
			)}

			<Popper
				open={openPopperMenu}
				anchorEl={anchorElPopperMenu}
				placement='bottom-end'
				transition
				className={`popper-menu-list progress-popper-menu`}
				// modifiers={{
				// 	preventOverflow: {
				// 		enabled: false,
				// 		boundariesElement: window,
				// 	},

				// 	flip: {
				// 		enabled: false, // true by default
				// 	},
				// }}
				id={`popper-menu`}
			>
				{({ TransitionProps }) => (
					<Fade {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleMenuClose}>
								<List>
									<ListItem id='conversation-icon'>
										<ConversationIcon />
										<ListItemText primary={t('conversationLabel')} />
									</ListItem>
									<ListItem id='viewOkr-icon'>
										<CreateOKRIcon />
										<ListItemText primary={t('viewOkr')} />
									</ListItem>
								</List>
							</ClickAwayListener>
						</Paper>
					</Fade>
				)}
			</Popper>
		</Box>
	);
};
