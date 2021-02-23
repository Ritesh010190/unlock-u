import React, { Fragment, useRef, useState } from 'react';
import { Box, ClickAwayListener, Grow, Paper, Popper, Slider, TextField, Typography } from '@material-ui/core';
import './style.scss';
import { getOkrProgressDetails, getTime } from '../../../../config/utils';

export const OkrProgressBar: React.FC<any> = (props) => {
	const { okr, type, t } = props;
	const { getPercent, color, okrProgress } = getOkrProgressDetails({
		value: okr.score,
		dueDate: okr.dueDate,
	});
	const anchorRef = useRef<any>(null);
	const [openProgressDetail, setOpenProgressDetail] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [showTime, setShowTime] = useState<boolean>(true);

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenProgressDetail(anchorEl ? false : true);
	};
	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenProgressDetail(false);
	};
	return (
		<Fragment>
			{type === 'okr' ? (
				<Box>
					<Typography>{okr.score}%</Typography>
					<Slider
						aria-label={t('MyGoalProgressSlider')}
						style={{ color }}
						value={okr.score}
						valueLabelDisplay='off'
						marks={false}
						step={10}
						disabled
					/>
					{okr.goalProgressTime && <Typography variant='body2'>Updated {getTime(okr.goalProgressTime)}</Typography>}
				</Box>
			) : okr.assignmentTypeId === 1 ? (
				//standalone Case
				<Fragment>
					<Box onClick={handleToggle} onMouseEnter={() => setShowTime(false)} onMouseLeave={() => setShowTime(true)}>
						<Typography>{t('notYetUpdated')}</Typography>
						<Slider
							aria-label={t('MyGoalProgressSlider')}
							style={{ color }}
							value={okr.score}
							valueLabelDisplay='off'
							marks={false}
							step={10}
							disabled
						/>
						{!showTime && <Typography variant='body2'>{t('clickToUpdateProgress')}</Typography>}
					</Box>
					<Popper
						className='popper-menu-list'
						open={openProgressDetail}
						anchorEl={anchorEl}
						placement='bottom-end'
						transition
					>
						{({ TransitionProps }) => (
							<Grow {...TransitionProps}>
								<ClickAwayListener onClickAway={handleClose}>
									<Paper>{t('wantsContribution', { name: 'Rahul' })}</Paper>
								</ClickAwayListener>
							</Grow>
						)}
					</Popper>
				</Fragment>
			) : (
				<Fragment>
					<Box onClick={handleToggle} onMouseEnter={() => setShowTime(false)} onMouseLeave={() => setShowTime(true)}>
						{okr.metricId === 1 ? (
							//=== Percentage
							<Fragment>
								<Typography>{okr.score}%</Typography>
								<Slider
									aria-label={t('MyGoalProgressSlider')}
									style={{ color }}
									value={okr.score}
									valueLabelDisplay='off'
									marks={false}
									step={10}
									disabled
								/>
							</Fragment>
						) : okr.metricId === 2 ? (
							//=== Currency
							<Fragment>
								<Typography>{okr.score}%</Typography>
								<Slider
									aria-label={t('MyGoalProgressSlider')}
									style={{ color }}
									value={okr.score}
									valueLabelDisplay='off'
									marks={false}
									step={10}
									disabled
								/>
							</Fragment>
						) : okr.metricId === 3 ? (
							//=== Numbers
							<Fragment>
								<Typography>{okr.score}%</Typography>
								<Slider
									aria-label={t('MyGoalProgressSlider')}
									style={{ color }}
									value={okr.score}
									valueLabelDisplay='off'
									marks={false}
									step={10}
									disabled
								/>
							</Fragment>
						) : okr.metricId === 4 ? (
							//=== Boolean
							<Fragment>
								<Typography>{okr.score}%</Typography>
								<Slider
									aria-label={t('MyGoalProgressSlider')}
									style={{ color }}
									value={okr.score}
									valueLabelDisplay='off'
									marks={false}
									step={10}
									disabled
								/>
							</Fragment>
						) : okr.metricId === 5 ? (
							//=== No Unit
							<Fragment>
								<Typography>{okr.score}%</Typography>
								<Slider
									aria-label={t('MyGoalProgressSlider')}
									style={{ color }}
									value={okr.score}
									valueLabelDisplay='off'
									marks={false}
									step={10}
									disabled
								/>
							</Fragment>
						) : (
							<></>
						)}

						<Typography variant='body2'>
							{showTime ? <Typography>Updated {getTime(okr.krProgressTime)}</Typography> : t('clickToUpdateProgress')}
						</Typography>
					</Box>

					<Popper
						className='popper-menu-list'
						open={openProgressDetail}
						anchorEl={anchorEl}
						placement='bottom-end'
						transition
					>
						{({ TransitionProps }) => (
							<Grow {...TransitionProps}>
								<ClickAwayListener onClickAway={handleClose}>
									<Paper>
										<Typography>Update Progress</Typography>
										{okr.metricId === 1 ? (
											//=== Percentage
											<Fragment>
												<Typography>{okr.score}%</Typography>
												<Slider value={okr.score} valueLabelDisplay='off' marks={false} step={5} />
											</Fragment>
										) : okr.metricId === 2 ? (
											//=== Currency
											<Fragment>
												<Typography>$</Typography>
												<TextField placeholder={'0'} />
											</Fragment>
										) : okr.metricId === 3 ? (
											//=== Numbers
											<Fragment>
												<Typography>$</Typography>
												<TextField placeholder={'0'} />
											</Fragment>
										) : okr.metricId === 4 ? (
											//=== Boolean
											<></>
										) : okr.metricId === 5 ? (
											//=== No Unit
											<></>
										) : (
											<></>
										)}
									</Paper>
								</ClickAwayListener>
							</Grow>
						)}
					</Popper>
				</Fragment>
			)}
		</Fragment>
	);
};
