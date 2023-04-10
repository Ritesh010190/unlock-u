import React, { useState } from 'react';
import {
	Box,
	Typography,
	Link,
	Popper,
	ClickAwayListener,
	Grow,
	TextField,
	InputAdornment,
	Slider,
	Paper,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';

import { Enums } from '../../config/enums';
import { OKRButton } from '../Common/OKRButton';
import { CancelIcon } from '../../config/svg/Action';
import { TickIcon } from '../../config/svg/CommonSvgIcon';
import { NumberFormatComponent } from '../Common/NumberFormat';

export const SOProgress: React.FC<any> = (props: any) => {
	const { openProgressDetail, setOpenProgressDetail, anchorEl, setAnchorEl, openPopper } = props;
	const { t } = useTranslation();

	const handleClose = (event: any) => {
		if (event) {
			event.preventDefault();
			event.stopPropagation();
		}
		// setProgressValue(0);
		setAnchorEl(null);
		setOpenProgressDetail(false);
	};
	return (
		<>
			{openProgressDetail && (
				<Popper
					className='popper-progress-bar popper-progress-bar-bottom popper-so-progress'
					open={openPopper}
					anchorEl={anchorEl}
					placement='bottom-end'
					modifiers={{
						preventOverflow: {
							enabled: false,
							boundariesElement: window,
						},
						flip: {
							enabled: false, // true by default
						},
					}}
					id={`kr-popper-}`}
				>
					{({ TransitionProps }) => (
						<Grow {...TransitionProps}>
							<ClickAwayListener onClickAway={handleClose}>
								<Box>
									<Paper>
										<Box className='popup-progress-top'>
											<Box className='popup-progress-area'>
												<Typography variant='h5' className='popper-progress-title'>
													{t('updateProgressLabel')}
												</Typography>
												<Box className='popup-progress-box'>
													<Typography variant='h6'>{100}%</Typography>
													<Box className='popup-progress-track'>
														<Box className='popup-progress-value'>
															<Typography variant='subtitle2'>%{'60'}</Typography>
															<Typography variant='subtitle2'>%{'70'}</Typography>
														</Box>
														<Box className='popup-progress-rail'>
															<Slider
																aria-label={t('MyGoalProgressSlider')}
																//style={{ color }}
																// value={okr.currentValue || okr.krCurrentValue}
																value={70}
																min={0}
																max={100}
																// valueLabelDisplay='off'
																// marks={false}
																// step={10}
																// onChangeCommitted={handleSliderChange}
																// onChange={(e, val) => {
																// 	setProgressValue(val);
																// 	handleSliderChange(e, val);
																// }}
																className={'show-blue-slider'}
															/>
														</Box>
													</Box>
												</Box>
												<Box className='progress-input-area'>
													<Box className='progress-link-icon'></Box>
													<Box className='progress-input-box'>
														<TextField
															placeholder={'100.00'}
															//value={scoreInNumber}
															inputProps={{
																maxLength: Enums.MAX_LENGTH_CURRENT_TARGET,
																inputType: 'numberFieldProgress',
															}}
															onChange={(e: any) => {
																//handleFieldChange(e.target.value);
															}}
															name='percentage'
															InputProps={{
																inputComponent: NumberFormatComponent,
																startAdornment: <InputAdornment position='start'>%</InputAdornment>,
															}}
														/>
													</Box>
												</Box>
											</Box>

											<Box className='progress-save-loader'>
												<Box className='spinner'>
													<Box className='bounce1'></Box>
													<Box className='bounce2'></Box>
													<Box className='bounce3'></Box>
												</Box>
											</Box>
										</Box>
										<Box className='progress-popup-actions'>
											<OKRButton
												className='progress-cancel'
												id={'progress-cancel'}
												icon={<CancelIcon />}
												handleClick={(e) => {
													//handleCloseProgressPopper(e, 1);
												}}
												// disabled={checkDisable()}
											/>
											<OKRButton
												className={`progress-save }`}
												id={'progress-save'}
												icon={<TickIcon />}
												//disabled={checkDisable()}
												handleClick={(e: any) => {
													//notesContent && handleSaveNotes(e);
													//saveProgress();
												}}
											/>
										</Box>
									</Paper>
								</Box>
							</ClickAwayListener>
						</Grow>
					)}
				</Popper>
			)}
		</>
	);
};
