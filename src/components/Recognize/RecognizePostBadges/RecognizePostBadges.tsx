import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Box, ClickAwayListener, Grow, Paper, Popper } from '@material-ui/core';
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
					text='Thank You'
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
				<OKRButton text='Rockstar' icon={<img src={thankYou} alt='' />} />
			</Box>
			<Box className='teams-filter-dropdown'>
				<OKRButton title={t('More Badges')} icon={<DownFilledArrow />} handleClick={handleBadgesListToggle} />
			</Box>
			<Popper
				className='popper-menu-list team-filter-list-menu'
				open={openBadgesList}
				anchorEl={anchorEl}
				placement='bottom-start'
				transition
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleBadgesListClose}>
								<RecognizePostBadges />
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Box>
	);
};
