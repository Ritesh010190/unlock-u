import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Box, ClickAwayListener, Grow, Paper, Popper, Typography } from '@material-ui/core';
import '../../../styles/pages/recognize/recognition.scss';
import { OKRButton } from '../../Common/OKRButton';
import rockStar from '../../../images/rockstar.svg';
import teamPlayer from '../../../images/team-player.svg';
import thankYou from '../../../images/thank-you.svg';
import { DownFilledArrow } from '../../../config/svg/ArrowSvg';
import { RecognizeBadges } from '../../Common/RecognizeBadges';

export const RecognizePostBadges = (props: any) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [openBadgesList, setOpenBadgesList] = useState<boolean>(false);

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
	return (
		<Box className='recog-post-badges'>
			<Box className='recog-badges-btns'>
				<OKRButton
					className='active'
					text='Rockstar'
					icon={
						<Badge
							anchorOrigin={{
								vertical: 'bottom',
								horizontal: 'right',
							}}
							className={'badge-anchor-bottom'}
						>
							<img src={rockStar} alt='' />
						</Badge>
					}
				/>
				<OKRButton text='Team Player' icon={<img src={teamPlayer} alt='' />} />
				<OKRButton text='Thank You' icon={<img src={thankYou} alt='' />} />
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
										<Box className='recognize-badge-box active'>
											<Box className='recognize-badge-icon'>
												<Badge
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={rockStar} alt='' />
												</Badge>
											</Box>
											<Typography variant='h6'>Rockstar</Typography>
										</Box>
										<Box className='recognize-badge-box'>
											<Box className='recognize-badge-icon'>
												<Badge
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={teamPlayer} alt='' />
												</Badge>
											</Box>
											<Typography variant='h6'>Team Player</Typography>
										</Box>
										<Box className='recognize-badge-box'>
											<Box className='recognize-badge-icon'>
												<Badge
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={thankYou} alt='' />
												</Badge>
											</Box>
											<Typography variant='h6'>Thank You</Typography>
										</Box>
										<Box className='recognize-badge-box'>
											<Box className='recognize-badge-icon'>
												<Badge
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={rockStar} alt='' />
												</Badge>
											</Box>
											<Typography variant='h6'>Rockstar</Typography>
										</Box>
										<Box className='recognize-badge-box'>
											<Box className='recognize-badge-icon'>
												<Badge
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={teamPlayer} alt='' />
												</Badge>
											</Box>
											<Typography variant='h6'>Team Player</Typography>
										</Box>
										<Box className='recognize-badge-box'>
											<Box className='recognize-badge-icon'>
												<Badge
													anchorOrigin={{
														vertical: 'bottom',
														horizontal: 'right',
													}}
													className={'badge-anchor-bottom'}
												>
													<img src={thankYou} alt='' />
												</Badge>
											</Box>
											<Typography variant='h6'>Thank You</Typography>
										</Box>
									</Box>
								</Box>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Box>
	);
};
