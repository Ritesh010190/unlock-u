import { Box, Button, ListItem, ListItemAvatar, ListItemText, Tooltip, Typography } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { checkPermission } from '../../../config/rolePermission';
import { AddIconSvg, DashIcon, PerformanceColoredIcon } from '../../../config/svg/CommonSvg';
import { addNewRole, addNewUsers, createTeams, supportModulePerform } from '../AdminConstant';
import { AdminListingTabs } from '../AdminListingTabs';
import { PopperMenu } from '../CommonComponent/PopperMenu';
import {
	AddRoleIcon,
	AddTeamsIcon,
	AddUserIcon,
	AssessmentFormsColoredIcon,
	PerformReviewIcon,
	ResetTypeIcon,
	ReviewTempIcon,
} from '../../../config/svg/CommonSvgIcon';
import { DialogComponent } from '../CommonComponent/DialogComponent';
import { checkSupportPermissionType } from '../../../config/utils';
import { useSelector } from 'react-redux';

export const SubHeader: React.FC<any> = (props) => {
	const {
		tabSelected,
		handleMenuClick,
		getPermissionResult,
		licenseDetails,
		setOrgDropdownSelected,
		orgDropdownSelected,
		handleAddPerformanceReviewBtnClick,
		setOpenAssessmentForm,
		setAssessmentTabSelected,
		setOpenRecognizeDrawer,
		handleTabMenuChange,
		handleAddAssessmentFormBtnClick,
	} = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const [modalOpen, setModalOpen] = useState(false);
	const { selectionValue } = useSelector((state: any) => state?.adminSettingReducer);
	const { currentSettingTab } = useSelector((state: any) => state.commonReducer);
	const { t } = useTranslation();

	useEffect(() => {
		// if (tabSelected) {
		setAnchorEl(null);
		setOpen(false);
		//}
	}, [tabSelected]);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = (e: any) => {
		setAnchorEl(null);
		setOpen(false);
	};
	const handleClickRecognize = (event: any) => {
		setOpenRecognizeDrawer(true);
	};
	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-admin-subheader');
		if (window.pageYOffset >= 88) {
			objElement?.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement?.classList.remove('sticky-header');
		}
	};
	return (
		<Box className='page-subheader' id='page-admin-subheader'>
			<Box className='page-subheader-inner'>
				<Box className='page-subheader-left'>
					<Box className='page-subheader-title'>
						<Typography variant='h2'>{t('admin')}</Typography>
					</Box>
					<AdminListingTabs
						tabSelected={props.tabSelected}
						handleTabChange={props.handleTabChange}
						setOrgDropdownValue={props.setOrgDropdownValue}
						setOrgDropdownSelected={setOrgDropdownSelected}
						orgDropdownSelected={orgDropdownSelected}
						handleClose={handleClose}
						handleTabMenuChange={handleTabMenuChange}
						handleAddPerformanceReviewBtnClick={handleAddPerformanceReviewBtnClick}
						{...props}
					/>
				</Box>

				<Box className='page-subheader-right' id='admin-plus-icon'>
					{props.tabSelected !== 3 && (
						<>
							{checkPermission(getPermissionResult?.employeePermissions, addNewUsers) ||
							checkPermission(getPermissionResult?.employeePermissions, addNewRole) ||
							checkPermission(getPermissionResult.employeePermissions, createTeams) ? (
								<>
									<Button
										className={open ? 'add-btn active' : 'add-btn'}
										color='primary'
										onClick={handleClick}
										id={'quick-link-add'}
									>
										<AddIconSvg />
									</Button>
									<PopperMenu
										{...props}
										anchorEl={anchorEl}
										open={open}
										handleClose={handleClose}
										children={
											<>
												{checkPermission(getPermissionResult?.employeePermissions, addNewUsers) ? (
													<ListItem
														id='add-user-tab'
														onClick={(e: any) => {
															handleClose(e);
															if (!licenseDetails || licenseDetails.isAddUserAllow === false) {
																setModalOpen(true);
															} else {
																handleMenuClick(e, 'addNewUsers');
															}
														}}
													>
														<ListItemAvatar>
															<AddUserIcon />
														</ListItemAvatar>
														<ListItemText primary={t('addUserLabel')} />
													</ListItem>
												) : (
													<></>
												)}
												{checkPermission(getPermissionResult.employeePermissions, createTeams) ? (
													<ListItem
														id='add-team-tab'
														onClick={(e: any) => {
															handleClose(e);
															handleMenuClick(e, 'addNewTeam');
														}}
													>
														<ListItemAvatar>
															<AddTeamsIcon />
														</ListItemAvatar>
														<ListItemText primary={t('addTeamsLabel')} />
													</ListItem>
												) : (
													<></>
												)}
												{checkPermission(getPermissionResult?.employeePermissions, addNewRole) ? (
													<ListItem
														id='add-role-tab'
														onClick={(e: any) => {
															handleClose(e);
															handleMenuClick(e, 'addNewRole');
														}}
													>
														<ListItemAvatar>
															<AddRoleIcon />
														</ListItemAvatar>
														<ListItemText primary={t('addRolesLabel')} />
													</ListItem>
												) : (
													<></>
												)}
											</>
										}
										connectorIcon={true}
									></PopperMenu>
								</>
							) : (
								<></>
							)}
						</>
					)}
					{props.tabSelected === 3 && checkSupportPermissionType(supportModulePerform) && (
						<>
							{currentSettingTab === 'recognition' ? (
								<Button className={'add-btn'} color='primary' onClick={handleClickRecognize} id={'add-badge-link'}>
									<AddIconSvg />
								</Button>
							) : currentSettingTab === 'performReview' ? (
								<Button
									className={open ? 'add-btn active' : 'add-btn'}
									color='primary'
									onClick={handleClick}
									id={'quick-link-add'}
								>
									<AddIconSvg />
								</Button>
							) : (
								<></>
							)}
							<PopperMenu
								{...props}
								anchorEl={anchorEl}
								open={open}
								handleClose={handleClose}
								children={
									<>
										<ListItem
											id='add-perform-tab'
											onClick={(e: any) => {
												handleClose(e);
												handleAddPerformanceReviewBtnClick(e, true, '');
											}}
										>
											<ListItemAvatar>
												<PerformanceColoredIcon />
											</ListItemAvatar>
											<ListItemText primary={t('performanceCycleLevel')} />
										</ListItem>
										{/* <ListItem
											id='add-review-tab'
											onClick={(e: any) => {
												handleClose(e);
												setOpenAssessmentForm({ open: true, ratingFormType: 'Add' });
												setAssessmentTabSelected({ activeTab: 1 });
											}}
										>
											<ListItemAvatar>
												<ReviewTempIcon />
											</ListItemAvatar>
											<ListItemText primary={t('addReviewTemplate')} />
										</ListItem> */}
										{/* <ListItem
											id='add-review-tab'
											onClick={(e: any) => {
												handleClose(e);
												handleAddAssessmentFormBtnClick(e, true, '');
											}}
										>
											<ListItemAvatar>
												<AssessmentFormsColoredIcon />
											</ListItemAvatar>
											<ListItemText primary={t('assessmentFormLevel')} />
										</ListItem> */}
									</>
								}
								connectorIcon={true}
							></PopperMenu>
						</>
					)}
					{props.tabSelected === 2 && orgDropdownSelected === 0 ? (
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
				</Box>
			</Box>

			{modalOpen && (
				<DialogComponent
					module='information'
					message={t('upgradeBufferLicenses')}
					handleCloseModal={() => {
						setModalOpen(false);
					}}
					isCancel={true}
					modalOpen={modalOpen}
				/>
			)}
		</Box>
	);
};
