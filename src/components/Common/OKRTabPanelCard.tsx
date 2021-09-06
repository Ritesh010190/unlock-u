import React, { Fragment, useState } from 'react';
import { Box, Avatar, Typography, Grow, Tooltip } from '@material-ui/core';
import '../../styles/globalComponents.scss';
import { LinkIcon, ProfileIcon } from '../../config/svg/CommonSvg';
import { ProgressUpArrow } from '../../config/svg/ArrowSvg';
import CircularProgress from '../OkrAction/CircularProgress';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../config/utils';
import { OkrPopperMenu } from '../../components/OkrAction/OkrPopperMenu';
import { HOME, USER_VIEW, PEOPLEMAPS, ALIGNMENTMAPS } from '../../config/app-url';
import { setLocalStorageItem } from '../../services/StorageService';
import { ContributorsListPopover } from './ContributorsListPopover';
import { AlignmentOkrListPopover } from './AlignmentOkrListPopover';

export const OKRTabPanelCard: React.FC<any> = (props) => {
	const { data, t, panelUsed, alignmentmapTab } = props;
	const directData = data.data ? data.data : data;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const contributorDetails = directData.contributorsLastSevenDaysProgress;
	const [okranchorEl, setOkrAnchorEl] = useState<any>(null);
	const [okropen, okrsetOpen] = useState<boolean>(false);
	const [scaleValue, setScaleValue] = React.useState<any>(1);
	/**
	 * Method to redirect user to people view when click on card
	 * @param e eventObject
	 * @param employeeObj Object
	 */
	const handleCardClick = async (e: any, directData: any) => {
		const employeeId = directData.employeeId;
		e.stopPropagation();
		e.preventDefault();
		window.scroll(0, 150);
		const dataObj = 'empId=' + employeeId;
		const resp = await props.getUserById(dataObj);
		if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: panelUsed || HOME,
					tabToOpen: 'directReport',
				})
			);

			if (panelUsed === '/alignment-maps') {
				setLocalStorageItem('currentUser', JSON.stringify(directData));
				props.history.push(PEOPLEMAPS);
				props.updateRoute(PEOPLEMAPS);
			} else {
				if (resp.data.entity) {
					setLocalStorageItem('currentUser', JSON.stringify(resp.data.entity));
				}
				props.resetOkr();
				props.history.push(USER_VIEW);
				props.updateRoute(USER_VIEW);
			}
		}
	};

	const handleProgressOpen = (event: any) => {
		event.stopPropagation();
		event.preventDefault();
		setAnchorEl(event.currentTarget);
		setOpen(true);
		if (props.diagramInstance) {
			setScaleValue(scaleValue ? props.diagramInstance.scrollSettings.currentZoom : 1);
		}
	};
	const handleOpen = (event: any) => {
		setOkrAnchorEl(event.currentTarget);
		okrsetOpen(true);
		if (props.diagramInstance) {
			setScaleValue(scaleValue ? props.diagramInstance.scrollSettings.currentZoom : 1);
		}
	};
	const handleClose = () => {
		okrsetOpen(false);
		setOkrAnchorEl(null);
	};
	return (
		<Fragment>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box
					onClick={(e) => {
						handleCardClick(e, directData);
					}}
					className={`okr-tabpanel-card ${
						props.tabFilter === 'compact'
							? 'okr-tabpanel-compact-card'
							: props.tabFilter === 'ultracompact'
							? 'okr-tabpanel-ultracompact-card'
							: ''
					}`}
				>
					<Box className='okr-tabpanel-card-top'>
						<Box className='user-info-details'>
							{directData?.imagePath ? (
								<Avatar
									className='avatar-default'
									alt={`${directData?.firstName} ${directData?.lastName}`}
									src={directData?.imagePath}
								/>
							) : (
								<Avatar
									className='avatar-default'
									style={{
										backgroundColor: getRandomBackgroundColor(directData?.backGroundColorCode),
										color: getRandomColor(directData?.colorCode),
									}}
								>
									{getUserName({
										firstName: directData?.firstName,
										lastName: directData?.lastName,
										fullName: directData?.fullname,
									})}
								</Avatar>
							)}

							<Box className='user-info-text'>
								<Typography variant='h4'>{`${directData?.firstName} ${directData?.lastName}`}</Typography>
								{props.tabFilter !== 'ultracompact' && (
									<Typography variant='body2'>{directData?.designation}</Typography>
								)}

								{props.panelUsed === ALIGNMENTMAPS ? (
									<Typography
										className='contribution-text'
										variant='body2'
										aria-owns={open ? 'mouse-over-popover' : undefined}
										aria-haspopup='true'
										onMouseOver={handleOpen}
										onMouseLeave={handleClose}
									>
										<LinkIcon /> {directData?.contributions} Contribution(s)
										<AlignmentOkrListPopover
											{...props}
											data={data?.data}
											open={okropen}
											setOpen={okrsetOpen}
											anchorEl={okranchorEl}
											setAnchorEl={setOkrAnchorEl}
											directReportCard={true}
											okrListKey={directData.directReportsObjectives}
											scaleValue={scaleValue}
											alignmentMapPopover={alignmentmapTab ? true : false}
											popoverClassName={
												alignmentmapTab ? 'okr-popover-dropdown scale-popover-dropdown' : 'okr-popover-dropdown'
											}
										/>
									</Typography>
								) : (
									<Typography className='contribution-text' variant='body2' aria-haspopup='true'>
										<LinkIcon /> {directData?.contributions} Contribution(s)
									</Typography>
								)}
							</Box>
						</Box>
						<Box className='okr-tabpanel-card-actions'>
							{props.tabFilter !== 'ultracompact' ? (
								<Box className='progressChart'>
									<CircularProgress
										percentage={directData?.score}
										colorCode={directData?.directReportColorCode}
										score={directData?.score}
									/>
								</Box>
							) : (
								<Box className='progressText'>
									<Typography
										variant='body1'
										style={{
											color: directData?.directReportColorCode ? `#${directData?.directReportColorCode}` : '#bdbdbd',
										}}
									>
										{directData?.score}%
									</Typography>
								</Box>
							)}

							{props.panelUsed && (
								<Box
									onClick={(e: any) => {
										e.stopPropagation();
									}}
								>
									<OkrPopperMenu
										poperClassName={
											alignmentmapTab
												? 'alignment-popper-menu popper-menu-list okr-list-popper-menu alignment-direct-menu'
												: 'alignment-popper-menu popper-menu-list okr-list-popper-menu dashboard-direct-menu'
										}
										{...props}
										okr={directData}
										directReports={true}
										panelUsed={props.panelUsed}
										t={t}
										poperPlacement={'bottom-end'}
										poperContainer={false}
										showGiveFeedback={1}
										diagramInstance={props.diagramInstance}
									/>
								</Box>
							)}
						</Box>
					</Box>
					{props.tabFilter !== 'ultracompact' ? (
						<Box className='okr-tabpanel-card-bottom'>
							<Box className='user-progress-text'>
								<Box>
									{props.tabFilter === 'compact' ? (
										<></>
									) : (
										<Fragment>
											{directData?.keyResultCount && directData?.keyResultCount > 0 ? (
												directData?.isDeltaVisible &&
												(directData?.lastSevenDaysProgress > 0 ? (
													<Typography variant='body2' className='progress-started' onClick={handleProgressOpen}>
														<ProgressUpArrow />
														{directData?.lastSevenDaysProgress}% Progress in last 7 Days
													</Typography>
												) : (
													<Typography variant='body2' className='progress-not-started'>
														0% Progress in last 7 Days
													</Typography>
												))
											) : (
												<Typography variant='body2'>{`OKRs not yet created`}</Typography>
											)}
										</Fragment>
									)}
									<Box className='tabpanel-okr-counts'>
										<Box className='okr-counts-text'>
											<Typography variant='body2'>
												{`${directData?.objectivesCount || directData?.objectiveCount} ${t('objectives')}`}
											</Typography>
											<Typography variant='body2'>{`${directData?.keyResultCount} ${t('keyResults')}`}</Typography>
										</Box>
									</Box>
								</Box>
							</Box>
							{open && (
								<ContributorsListPopover
									{...props}
									open={open}
									setOpen={setOpen}
									anchorEl={anchorEl}
									setAnchorEl={setAnchorEl}
									contributorDetails={contributorDetails}
									loginUserAvatar={false}
									poperContainer={false}
									scaleValue={scaleValue}
									contributorClassName={
										alignmentmapTab
											? 'contributor-details-popover alignment-direct-contributor'
											: 'contributor-details-popover'
									}
									alignmentMapPopover={alignmentmapTab ? true : false}
								/>
							)}
						</Box>
					) : (
						<></>
					)}
					{props.tabFilter === 'compact' || props.tabFilter === 'ultracompact' ? (
						<></>
					) : (
						<>
							{directData?.teamScore && (
								<Box className='direct-reports-bottom'>
									<Box className='teams-tags'>
										<Box className='team-tag recruitment-tag'>
											<Box
												className='team-tag-text'
												style={{
													backgroundColor: getRandomBackgroundColor(directData?.backGroundColorCode),
													color: getRandomColor(directData?.colorCode),
												}}
											>
												{directData?.organizationName && directData?.organizationName.length > 10 ? (
													<Tooltip title={directData?.organizationName} aria-label='Organization Name' arrow>
														<Typography
															variant='body2'
															style={{
																color: getRandomColor(directData?.colorCode),
															}}
														>
															{directData?.organizationName.substring(0, 10)}...
														</Typography>
													</Tooltip>
												) : (
													<Typography
														variant='body2'
														style={{
															color: getRandomColor(directData?.colorCode),
														}}
													>
														{directData?.organizationName}
													</Typography>
												)}
											</Box>
											<Box
												className='team-progress'
												style={{ background: directData?.teamColorCode ? `#${directData?.teamColorCode}` : '#bdbdbd' }}
											>
												<Typography variant='body2'>{directData?.teamScore}%</Typography>
											</Box>
										</Box>
									</Box>
									<Box className='user-count-txt'>
										<ProfileIcon />
										<Typography variant='body2'>{directData?.contributorsCount}</Typography>
									</Box>
								</Box>
							)}
						</>
					)}
				</Box>
			</Grow>
		</Fragment>
	);
};
