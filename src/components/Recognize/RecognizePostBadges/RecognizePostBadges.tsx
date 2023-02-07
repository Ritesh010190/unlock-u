import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Box, ClickAwayListener, Grow, Paper, Popper, Typography } from '@material-ui/core';
import '../../../styles/pages/recognize/recognition.scss';
import { OKRButton } from '../../Common/OKRButton';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';
import { useSelector } from 'react-redux';
import { Skeleton } from '@material-ui/lab';

export const RecognizePostBadges = (props: any) => {
	const { activeBadgeData, setActiveBadgeData, formErrors, setFormErrors } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [openBadgesList, setOpenBadgesList] = useState<boolean>(false);
	const [activeBadgeId, setActiveBadgeId] = useState<number>(0);

	const { recognizeBadges } = useSelector((state: any) => state.recognizeReducer);

	useEffect(() => {
		if (activeBadgeData && activeBadgeData.recognitionCategoryId) {
			setActiveBadgeId(activeBadgeData.recognitionCategoryId);
		}
	}, [activeBadgeData]);

	const handleBadgesListToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenBadgesList(anchorEl ? false : true);
	};
	const handleBadgesListClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenBadgesList(false);
	};
	const handleBadgeSelect = (item: any) => {
		if (item.recognitionCategoryId === activeBadgeData.recognitionCategoryId) {
			setActiveBadgeData({});
			setActiveBadgeId(0);
		} else {
			setActiveBadgeData(item);
		}
		setFormErrors({
			...formErrors,
			badge: '',
		});
		setAnchorEl(null);
		setOpenBadgesList(false);
	};
	return (
		<>
			<Box className='recog-post-badges'>
				<Box className='recognize-badge-box'>
					<Box className='recognize-badge-icon'>
						<Badge
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'right',
							}}
							className={'badge-anchor-bottom'}
						>
							<img src={} alt='' />
						</Badge>
					</Box>
					<Typography variant='h6'>{}</Typography>
				</Box>
				<Box className='recognize-badge-box'>
					<Box className='recognize-badge-icon'>
						<Skeleton animation={false} variant='circle' width={50} height={50}>
							<Badge
								anchorOrigin={{
									vertical: 'bottom',
									horizontal: 'right',
								}}
								className={'badge-anchor-bottom'}
							></Badge>
						</Skeleton>
					</Box>
					<Skeleton animation={false} width='60%'>
						<Typography>.</Typography>
					</Skeleton>
					<Skeleton animation={false} width='40%'>
						<Typography>.</Typography>
					</Skeleton>
				</Box>
				<Box className='badges-filter-dropdown'>
					<OKRButton title={t('More Badges')} icon={<DownFilledArrow />} handleClick={handleBadgesListToggle} />
				</Box>
				<Popper
					className='popper-menu-list badges-list-popper'
					open={openBadgesList}
					anchorEl={anchorEl}
					placement='bottom-start'
					transition
				>
					{({ TransitionProps }) => (
						<Grow {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handleBadgesListClose}>
									<Box className='recognize-badge-wrapper'>
										<Box className='recognize-badge-wrapper-inner'>
											{recognizeBadges &&
												recognizeBadges.length > 0 &&
												recognizeBadges.map((item: any, index: number) => {
													return (
														<Box
															className={`recognize-badge-box ${
																activeBadgeId === item.recognitionCategoryId ? 'active' : ''
															}`}
															onClick={() => {
																handleBadgeSelect(item);
															}}
														>
															<Box className='recognize-badge-icon'>
																<Badge
																	anchorOrigin={{
																		vertical: 'bottom',
																		horizontal: 'right',
																	}}
																	className={'badge-anchor-bottom'}
																>
																	<img src={item.imageFilePath} alt='' />
																</Badge>
															</Box>
															<Typography variant='h6'>{item.name}</Typography>
														</Box>
													);
												})}
										</Box>
									</Box>
								</ClickAwayListener>
							</Paper>
						</Grow>
					)}
				</Popper>
			</Box>
			{/* <Box className='recog-post-badges'>
				<Box className='recog-badges-btns'>
					{recognizeBadges &&
						recognizeBadges.length > 0 &&
						recognizeBadges.map((item: any, index: number) => {
							if (index <= 2 || activeBadgeId === item.recognitionCategoryId) {
								return (
									<OKRButton
										className={`${activeBadgeId === item.recognitionCategoryId ? 'active' : ''}`}
										text={item.name}
										icon={
											activeBadgeId === item.recognitionCategoryId ? (
												<Badge
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={item.imageFilePath} alt='' />
												</Badge>
											) : (
												<img src={item.imageFilePath} alt='' />
											)
										}
										handleClick={() => {
											handleBadgeSelect(item);
										}}
									/>
								);
							}
							return <></>;
						})}
				</Box>
				<Box className='badges-filter-dropdown'>
					{recognizeBadges.length > 3 && (
						<OKRButton title={t('More Badges')} icon={<DownFilledArrow />} handleClick={handleBadgesListToggle} />
					)}
				</Box>
				<Popper
					className='popper-menu-list badges-list-popper'
					open={openBadgesList}
					anchorEl={anchorEl}
					placement='bottom-start'
					transition
				>
					{({ TransitionProps }) => (
						<Grow {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handleBadgesListClose}>
									<Box className='recognize-badge-wrapper'>
										<Box className='recognize-badge-wrapper-inner'>
											{recognizeBadges &&
												recognizeBadges.length > 0 &&
												recognizeBadges.map((item: any, index: number) => {
													return (
														<Box
															className={`recognize-badge-box ${
																activeBadgeId === item.recognitionCategoryId ? 'active' : ''
															}`}
															onClick={() => {
																handleBadgeSelect(item);
															}}
														>
															<Box className='recognize-badge-icon'>
																<Badge
																	anchorOrigin={{
																		vertical: 'bottom',
																		horizontal: 'right',
																	}}
																	className={'badge-anchor-bottom'}
																>
																	<img src={item.imageFilePath} alt='' />
																</Badge>
															</Box>
															<Typography variant='h6'>{item.name}</Typography>
														</Box>
													);
												})}
										</Box>
									</Box>
								</ClickAwayListener>
							</Paper>
						</Grow>
					)}
				</Popper>

				<Box className='help-text'>
					{formErrors?.badge !== '' ? <Typography className='error-text'>{formErrors.badge}</Typography> : <></>}
				</Box>
			</Box> */}
		</>
	);
};
