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
} from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { LeftSubMenu } from './LeftSubMenu';
import { OKRPopper } from '../Common/OKRPopper';

export const LeftClickAway: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const { btnIcon, btnTooltip, children } = props;
	const [open, setOpen] = React.useState(false);
	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

	const handleClick = (e: any) => {
		setOpen((prev) => !prev);
	};

	const handleClickAway = (e: any) => {
		setOpen(false);
	};
	console.log(anchorEl);
	return (
		<Box>
			<ClickAwayListener onClickAway={(e) => handleClickAway(e)}>
				<Box className='menu-links' id={'align'} onClick={(e) => handleClick(e)}>
					<OKRButton icon={btnIcon} title={btnTooltip} tooltipPlacement={'right'} className={open ? 'active' : ''} />
					{open ? <Box className='left-sub-menu-dropdown'>{children}</Box> : null}
				</Box>
			</ClickAwayListener>
		</Box>
	);
};
