import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, Paper, Popper, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import {
	AlignIcon,
	DashboardIcon,
	EngageIcon,
	LearnLinkIcon,
	PerformanceIcon,
	ReportsLinkIcon,
	RewardsIcon,
	TeamIcon,
} from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { LeftSubMenu } from './LeftSubMenu';
import { OKRPopper } from '../Common/OKRPopper';
import { LeftClickAway } from './LeftClickAway';
import { ObjectiveIcon } from '../../config/svg/MyGoalSvg';

export const LeftTopMenu: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState(true);
	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

	const [poperOpen, setPoperOpen] = React.useState([]); // array of popers states
	const [justChange, setJustChange] = React.useState(); // array of popers states

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen((previousOpen) => !previousOpen);
	};

	// one handle click for open/close
	const handleSubClick = (event: any, uniqueid: any) => {
		setAnchorEl(event.currentTarget);
		setOpen((prev) => justChange !== uniqueid || !prev);
		setJustChange(uniqueid);
	};
	const handleClose = (event: any, uniqueid: any) => {
		console.log(event);
		setOpen(false);
		setAnchorEl(null);
		//setOpen((prev) => justChange !== uniqueid || !prev);
		//setAnchorEl(null);
	};
	// const handleClick = () => {
	// 	setOpen((prev) => !prev);
	// };

	// const handleClickAway = () => {
	// 	setOpen(false);
	// };
	console.log(anchorEl);
	return (
		<Box>
			<List className='left-menu-links' disablePadding>
				<ListItem>
					<OKRButton icon={<DashboardIcon />} title={t('dashboardLabel')} tooltipPlacement={'right'} />
				</ListItem>
				<ListItem>
					<LeftClickAway btnIcon={<AlignIcon />} btnTooltip={t('alignLabel')} children={<LeftSubMenu {...props} />} />
				</ListItem>
				<ListItem>
					<LeftClickAway
						btnIcon={<EngageIcon />}
						btnTooltip={t('engageLabel')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem>
									<ObjectiveIcon />
									<Typography variant='h5'>{t('myOkrsLabel')}</Typography>
								</ListItem>
								<ListItem>
									<TeamIcon />
									<Typography variant='h5'>{t('TeamOkrsLabel')}</Typography>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
				<ListItem>
					<OKRButton icon={<PerformanceIcon />} title={t('performanceLabel')} tooltipPlacement={'right'} />
				</ListItem>
				<ListItem>
					<OKRButton icon={<RewardsIcon />} title={t('rewardsLabel')} tooltipPlacement={'right'} />
				</ListItem>
				<ListItem>
					<OKRButton icon={<LearnLinkIcon />} title={t('learnLabel')} tooltipPlacement={'right'} />
				</ListItem>
				<ListItem>
					<OKRButton icon={<ReportsLinkIcon />} title={t('reports')} tooltipPlacement={'right'} />
				</ListItem>
			</List>
			{/* <OKRPopper
				anchorEl={justChange}
				openPopper={open}
				setOpenPopper={setOpen}
				setAnchorEl={setAnchorEl}
				popperPlacement={'right'}
				popperClassName={'left-sub-menu-dropdown'}
				children={<LeftSubMenu {...props} />}
			/> */}
			{/* <Popper open={open} anchorEl={anchorEl} transition>
				{({ TransitionProps }) => (
					<ClickAwayListener onClickAway={(e) => handleClose(e, justChange)}>
						<Paper>
							<Typography>The content of the Popper.</Typography>
						</Paper>
					</ClickAwayListener>
				)}
			</Popper> */}
		</Box>
	);
};
