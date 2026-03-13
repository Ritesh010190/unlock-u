import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { NativeTabs as Tabs, NativeTab as Tab, NativeTooltip as Tooltip } from '../utils/NativeMui';
import { ObjectiveIcon, TeamIcon, DirectReportsIcon, CheckInsIcon, ArchiveIcon } from '../../../config/svg/MyGoalSvg';
import { AddIconSvg, AlertInfoIcon, DashIcon, InfoIcon, OrgChartIcon } from '../../../config/svg/CommonSvg';
import { PopperMenu } from '../common/GoalsPopperMenu';
import { BottomArrowIcon, ResetTypeIcon } from '../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../config/enums';
import { supportModuleAlignGoals, supportModuleAlignOkr } from '../../Admin/AdminConstant';
import { checkSupportPermission } from '../../../config/utils';
import { getOkrMasterData } from '../../../action/myGoal';
import { useDispatch, useSelector } from 'react-redux';

export const OkrTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`align-tabpanel-${index}`}
			aria-labelledby={value === index ? `align-tab-${index}` : undefined}
			{...other}
		>
			{value === index && <div>{children}</div>}
		</div>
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

export const OkrListingTabs: React.FC<any> = (props) => {
	const {
		t,
		tabValue,
		handleTabChange,
		userDetail,
		okrType,
		showHideArchiveList,
		showArchiveList,
		isGoalTabs,
		isKpiTabs,
	} = props;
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
			{!isGoalTabs() && !isKpiTabs() && (
				<Tabs className='okr-tabs okr-tabs-space' value={tabValue} onChange={handleTabChange} aria-label='OKR Tabs'>
					<Tab
						className={`my-okr-tab not-filled-icon ${showArchiveList ? 'selected' : ''} `}
						//icon={showArchiveList ? <ArchiveIcon /> : <ObjectiveIcon />}
						label={
							<>
								{showArchiveList ? (
									t('archive')
								) : (
									<div className='btn-text-wrap'>
										{/* {props.confidenceAlertData?.isNewOkrAlert || props.confidenceAlertData?.isConfidenceAlert ? ( */}
										{/* {props.confidenceAlertData?.isNewOkrAlert ? ( */}
										<Tooltip
											placement='top'
											arrow
											classes={{ popper: 'tooltip-alert' }}
											title={
												// props.confidenceAlertData?.isNewOkrAlert && props.confidenceAlertData?.isConfidenceAlert ? (
												// 	<List>
												// 		<ListItem>{t('receivedNewRequest')}</ListItem>
												// 		{/* <ListItem>{t('updateConfidence')}</ListItem> */}
												// 	</List>
												// ) :
												props.confidenceAlertData?.isNewOkrAlert ? t('receivedNewRequest') : <></>
											}
										>
											{goalConversationAlert?.isConversationRedDotAlert && tabValue !== 6 ? (
												<span className='MuiBadge-root badge-icon okr-badge-icon'>
													<span className='MuiBadge-badge'>
														<AlertInfoIcon />
													</span>
												</span>
											) : (
												<></>
											)}
										</Tooltip>
										{/* ) : (
											''
										)} */}
										{t('myOkrsLabel')}
									</div>
								)}
								{props.userSelectedCycle?.cycleStatus === Enums.PAST_CYCLE_ID && (
									<span className='arrowIcon' onClick={handleClick} id='my-okr-dropdown-icon'>
										<BottomArrowIcon />
									</span>
								)}
							</>
						}
						value={0}
						{...a11yProps(0)}
						id={`align-tab-0`}
						aria-controls={`align-tabpanel-0`}
					/>
					<Tab
						disabled={okrType === 1}
						//icon={<TeamIcon />}
						value={1}
						label={t('teamOkrsLabel')}
						{...a11yProps(1)}
						id={`align-tab-1`}
						aria-controls={`align-tabpanel-1`}
					/>
					{props.isFutureCycle !== true && (
						<Tab
							className='org-tab'
							//icon={<OrgChartIcon />}
							label={t('orgChartLabel')}
							value={4}
							{...a11yProps(4)}
							id={`align-tab-4`}
							aria-controls={`align-tabpanel-4`}
						/>
					)}
					<Tab
						label={t('alignmentMaps')}
						value={5}
						{...a11yProps(5)}
						id={`align-tab-5`}
						aria-controls={`align-tabpanel-5`}
					/>
					{/* {userDetail.directReports && ( */}
					<Tab
						disabled={okrType === 1}
						//icon={<DirectReportsIcon />}
						label={t('peoplesProgress')}
						value={2}
						{...a11yProps(2)}
						id={`align-tab-2`}
						aria-controls={`align-tabpanel-2`}
					/>
					{/* )} */}

					{/* {!props.isFutureCycle && (
					<Tab
						icon={<CheckInsIcon />}
						label={
							<>
								<Badge
									className='badge-icon'
									overlap='rectangular'
									badgeContent={props.checkInResult?.isAlert && <AlertInfoIcon />}
								>
									{t('checkInsLabel')}
								</Badge>
							</>
						}
						value={3}
						className='check-ins-tab'
						{...a11yProps(3)}
					/>
				)} */}
				</Tabs>
			)}
			{isGoalTabs() && (
				<Tabs className='okr-tabs okr-tabs-space' value={tabValue} onChange={handleTabChange} aria-label='Goal Tabs'>
					<Tab
						value={6}
						label={
							<div className='btn-text-wrap'>
								{goalConversationAlert?.isConversationRedDotAlert && tabValue !== 6 && (
									<Tooltip
										placement='top'
										arrow
										classes={{ popper: 'tooltip-alert' }}
										title={goalConversationAlert.conversationRedDotAlert + ' new goal message(s)'}
									>
										<span className='MuiBadge-root badge-icon okr-badge-icon'>
											<span className='MuiBadge-badge'>
												<AlertInfoIcon />
											</span>
										</span>
									</Tooltip>
								)}
								{t('myGoalsLabel')}
							</div>
						}
						{...a11yProps(6)}
						id={`align-tab-6`}
						aria-controls={`align-tabpanel-6`}
					/>
					{okrMasterData?.isGoalCycleDrAvailable && (
						<Tab
							value={7}
							label={t('directReportsGoals')}
							{...a11yProps(7)}
							id={`align-tab-7`}
							aria-controls={`align-tabpanel-7`}
						/>
					)}
				</Tabs>
			)}
			{isKpiTabs() && (
				<Tabs className='okr-tabs okr-tabs-space' value={tabValue} onChange={handleTabChange} aria-label='KPI Tabs'>
					<Tab value={9} label={t('myKpis')} {...a11yProps(8)} />
					<Tab value={10} label={t('peopleProgress')} {...a11yProps(9)} />
					{/* <Tab value={11} label={t('overallProgress')} {...a11yProps(10)} /> */}
				</Tabs>
			)}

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
						<li
							onClick={(e: any) => {
								showHideArchiveList(0);
								handleClose(e);
								props.handleOkrTypeChange(0);
							}}
							className={tabValue === 0 && showArchiveList === false ? 'active' : ''}
							id='my-okr-link'
						>
							<div className='list-item-avatar'>
								<ObjectiveIcon />
							</div>
							<span>{t('myOkrsLabel')}</span>
						</li>
						<li
							onClick={(e: any) => {
								showHideArchiveList(1);
								handleClose(e);
								props.handleOkrTypeChange(1);
							}}
							className={showArchiveList === true ? 'active' : ''}
							id='archive-link'
						>
							<div className='list-item-avatar'>
								<ArchiveIcon />
							</div>
							<span>{t('archive')}</span>
						</li>
					</>
				}
			></PopperMenu>

			{tabValue === 4 ? (
				<div className='chart-zoom-buttons'>
					<Tooltip arrow title={t('zoomInLabel')} placement={'left-end'}>
						<button type='button' className='zoom-button' id='zoom-in'>
							<AddIconSvg />
						</button>
					</Tooltip>
					<Tooltip arrow title={t('zoomOutLabel')} placement={'left-end'}>
						<button type='button' className='zoom-button' id='zoom-out'>
							<DashIcon />
						</button>
					</Tooltip>
					<Tooltip arrow title={t('resetLabel')} placement={'left-end'}>
						<button type='button' className='zoom-button reset-btn' id='zoom-extent'>
							<ResetTypeIcon />
						</button>
					</Tooltip>
				</div>
			) : (
				<></>
			)}
		</>
	);
};
