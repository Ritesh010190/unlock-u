import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem } from '@material-ui/core';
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
import { HOME, ALIGNMENTMAPS, ADMIN, REPORTS } from '../../config/app-url';

export const LeftTopMenu: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState(false);
	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen((prev) => !prev);
	};

	return (
		<Box>
			<List className='left-menu-links' disablePadding>
				<ListItem>
					<OKRButton
						handleClick={(e) => {
							props.switchUser(e, 'user', HOME);
						}}
						icon={<DashboardIcon />}
						title={t('dashboardLabel')}
						tooltipPlacement={'right'}
					/>
				</ListItem>
				<ListItem>
					<Box className='menu-links'>
						<OKRButton
							icon={<AlignIcon />}
							title={t('alignLabel')}
							tooltipPlacement={'right'}
							className={open ? 'active' : ''}
						/>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='menu-links' onClick={handleClick}>
						<OKRButton
							icon={<EngageIcon />}
							title={t('engageLabel')}
							tooltipPlacement={'right'}
							className={open ? 'active' : ''}
						/>
					</Box>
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
					<OKRButton
						className={props.currentRoute === REPORTS ? 'active' : ''}
						handleClick={(e) => {
							props.switchUser(e, 'user', REPORTS);
						}}
						icon={<ReportsLinkIcon />}
						title={t('reports')}
						tooltipPlacement={'right'}
					/>
				</ListItem>
			</List>
			<OKRPopper
				anchorEl={anchorEl}
				openPopper={open}
				setOpenPopper={setOpen}
				setAnchorEl={setAnchorEl}
				popperPlacement={'right'}
				//popperContainer={true}
				popperClassName={'left-sub-menu-dropdown'}
				children={<LeftSubMenu {...props} />}
			/>
		</Box>
	);
};
