import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Badge, Box, List, ListItem, ListItemAvatar, ListItemText, Tab, Tabs, Tooltip } from '@material-ui/core';
import { ObjectiveIcon, TeamIcon, DirectReportsIcon, CheckInsIcon, ArchiveIcon } from '../../../config/svg/MyGoalSvg';
import { AddIconSvg, AlertInfoIcon, DashIcon, InfoIcon, OrgChartIcon } from '../../../config/svg/CommonSvg';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { BottomArrowIcon, ResetTypeIcon } from '../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../config/enums';
import { supportModuleAlignGoals, supportModuleAlignOkr } from '../../Admin/AdminConstant';
import { checkSupportPermission } from '../../../config/utils';
import { getOkrMasterData } from '../../../action/myGoal';
import { useDispatch, useSelector } from 'react-redux';

export const OkrTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`align-tabpanel-${index}`}
			aria-labelledby={`align-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

OkrTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `okr-tab-${index}`,
		'aria-controls': `okr-tabpanel-${index}`,
	};
}

export const KpisTabs: React.FC<any> = (props) => {
	const { t, tabValue, handleTabChange, userDetail, okrType, showHideArchiveList, showArchiveList } = props;
	const { goalConversationAlert } = useSelector((state: any) => state.adminSettingReducer);
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleClick = (event: any) => {
		if (tabValue === 0) {
			event.stopPropagation();
		}
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpen(false);
	};
	const dispatch = useDispatch();

	const { okrMasterData } = useSelector((state: any) => state?.okrReducer);

	return (
		<>
			{/* {checkSupportPermission(supportModuleAlignGoals) && ( */}
			<Tabs className='okr-tabs okr-tabs-space' value={tabValue} onChange={handleTabChange} aria-label='OKR Tabs'>
				<Tab
					value={6}
					label={
						<Box className='btn-text-wrap'>
							{goalConversationAlert?.isConversationRedDotAlert && tabValue !== 6 && (
								<Tooltip
									placement='top'
									arrow
									classes={{ popper: 'tooltip-alert' }}
									title={goalConversationAlert.conversationRedDotAlert + ' new goal message(s)'}
								>
									<Badge
										className={'badge-icon okr-badge-icon'}
										overlap='rectangular'
										badgeContent={<AlertInfoIcon />}
									></Badge>
								</Tooltip>
							)}
							{t('myGoalsLabel')}
						</Box>
					}
					{...a11yProps(6)}
				/>
				{okrMasterData?.isGoalCycleDrAvailable && <Tab value={7} label={t('directReportsGoals')} {...a11yProps(7)} />}
			</Tabs>
			{/* )} */}

			<PopperMenu
				anchorEl={anchorEl}
				open={open}
				handleClose={handleClose}
				connectorIcon={false}
				popperClassName={'popper-menu popper-okr-menu'}
				popperPlacement={'bottom-start'}
				{...props}
				children={
					<>
						<ListItem
							onClick={(e: any) => {
								showHideArchiveList(0);
								handleClose(e);
								props.handleOkrTypeChange(0);
							}}
							className={tabValue === 0 && showArchiveList === false ? 'active' : ''}
							id='my-okr-link'
						>
							<ListItemAvatar>
								<ObjectiveIcon />
							</ListItemAvatar>
							<ListItemText primary={t('myOkrsLabel')} />
						</ListItem>
						<ListItem
							onClick={(e: any) => {
								showHideArchiveList(1);
								handleClose(e);
								props.handleOkrTypeChange(1);
							}}
							className={showArchiveList === true ? 'active' : ''}
							id='archive-link'
						>
							<ListItemAvatar>
								<ArchiveIcon />
							</ListItemAvatar>
							<ListItemText primary={t('archive')} />
						</ListItem>
					</>
				}
			></PopperMenu>

			{tabValue === 4 ? (
				<Box className='chart-zoom-buttons'>
					<Tooltip arrow title={t('zoomInLabel')} placement={'left-end'}>
						<button className='zoom-button' id='zoom-in'>
							<AddIconSvg />
						</button>
					</Tooltip>
					<Tooltip arrow title={t('zoomOutLabel')} placement={'left-end'}>
						<button className='zoom-button' id='zoom-out'>
							<DashIcon />
						</button>
					</Tooltip>
					<Tooltip arrow title={t('resetLabel')} placement={'left-end'}>
						<button className='zoom-button reset-btn' id='zoom-extent'>
							<ResetTypeIcon />
						</button>
					</Tooltip>
				</Box>
			) : (
				<></>
			)}
		</>
	);
};
