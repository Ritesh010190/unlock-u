import { Box, ClickAwayListener, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { OKRButton } from '../../../Common/OKRButton';
import { KababIcon, TickIcon, UnLockIcon, UserIcon } from '../../svg/CommonSvgIcon';
import { ErrorIcon, ReportingToIcon, RoleIcon } from '../../svg/formElementIcons';
import { useTranslation } from 'react-i18next';
import '../../styles/bulkUserEdit.scss';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { USER_ROLE_ID } from '../../../../config/users';
import { Enums } from '../../../../config/enums';
import { useSnackbar } from 'notistack';
import { PopperMenu } from '../../CommonComponent/PopperMenu';
import { checkPermission } from '../../../../config/rolePermission';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';
import { deleteUsers } from '../../AdminConstant';
import { DialogComponent } from '../../CommonComponent/DialogComponent';

export const BulkUserEdit: React.FC<any> = (props) => {
	const { checkedUser, rolesDataResult, getActiveRoles, getPermissionResult } = props;
	const { t } = useTranslation();
	const [open, setOpen] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const [openChangeRole, setOpenChangeRole] = useState<boolean>(false);
	const [rolesOptions, setRolesOptions] = useState<any>([]);
	const [selectedRole, setSelectedRole] = useState(0);
	const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
	const { enqueueSnackbar } = useSnackbar();

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};

	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};

	useEffect(() => {
		if (!rolesDataResult || rolesDataResult.length === 0) {
			getActiveRoles();
		} else {
			let defaultRole: any = [];
			let rolesOptionsList = rolesDataResult.map((rolesData: any) => {
				if (rolesData.roleId === USER_ROLE_ID) {
					defaultRole.push({
						...rolesData,
						label: rolesData.roleName,
						value: rolesData.roleId,
					});
				}
				return {
					...rolesData,
					label: rolesData.roleName,
					value: rolesData.roleId,
				};
			});
			setRolesOptions(rolesOptionsList);
		}
	}, [rolesDataResult]);

	const handleUpdateRole = async () => {
		const response = await props.changeUsersRole(checkedUser);
		if (response.data.status === Enums.STATUS_SUCCESS) {
			// Handle Success
		} else if (response.data.status === Enums.STATUS_BAD_REQUEST) {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages} `, 'error');
		}
	};

	const handleUnlockUser = async () => {
		const response = await props.unlockUsers(checkedUser);
		if (response.data.status === Enums.STATUS_SUCCESS) {
			// Handle Success
		} else if (response.data.status === Enums.STATUS_BAD_REQUEST) {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages} `, 'error');
		}
	};
	const handleDeleteUser = async () => {
		setOpenDeleteDialog(false);
		const response = await props.deleteUsers(checkedUser);
		if (response.data.status === Enums.STATUS_SUCCESS) {
			// Handle Success
		} else if (response.data.status === Enums.STATUS_BAD_REQUEST) {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			showApiMsgs(`${messages} `, 'error');
		}
	};

	const handleDialogCancelClick = () => {
		setOpenDeleteDialog(false);
	};

	return (
		<Fragment>
			<Box className='bulk-user-edit-bar'>
				<Box className='bulk-user-selected'>
					<Typography variant='body1'>
						<TickIcon />
						{checkedUser && checkedUser.length} {t('selectedLabel')}
					</Typography>
				</Box>
				<Box className='bulk-user-action'>
					<List component='ul' disablePadding>
						<ListItem className={openChangeRole ? 'active-whiteColor' : ''}>
							<OKRButton
								icon={<RoleIcon />}
								title={t('changeRoleLabel')}
								handleClick={() => setOpenChangeRole(true)}
								className='action-btn'
							></OKRButton>
							{openChangeRole ? (
								<Box className='bulk-user-popover'>
									<Box className='connnector-icon'></Box>
									<ClickAwayListener onClickAway={() => setOpenChangeRole(false)}>
										<Box className='change-role-popup'>
											<Box className='bulk-user-popup-head'>
												<Typography variant='h3'>{t('changeRoleLabel')}</Typography>
											</Box>
											<Box className='bulk-user-popup-content'>
												<Box className='selected-user-message'>
													<ErrorIcon />
													<Typography variant='body2'>{t('selectedUsersMessage')}</Typography>
												</Box>
												<Box className='user-selected-info'>
													<UserIcon />
													<Typography>
														{checkedUser && checkedUser.length} {`${t('RoleListUsers')} ${t('selectedLabel')}`}
													</Typography>
												</Box>
												<Box className='user-role-dropdown'>
													<Box className='select-user-role'>
														<RoleIcon />
														<Typography>{t('newRoleLabel')}</Typography>
													</Box>
													<MultiSelect
														key={'rolesIdDropdown'}
														selectedOptions={selectedRole}
														onSelectOption={(value: any) => {
															setSelectedRole(value);
														}}
														optionsList={rolesOptions}
														customFilter={(option: any, searchText: any) => {
															if (option.label.toLowerCase().includes(searchText.toLowerCase())) {
																return true;
															}
														}}
														placeHolder={t('assignRoleLabel')}
														noOptionsMessage={<NoSearchRecord />}
														fetchAsyncData={false}
														isSingleSelection={false}
														performSearch={() => {}}
														closeMenuOnSelect={true}
														labelTemplate={'onlyLabel'}
														isMulti={false}
														selectClassName={'user-role-dropdown '}
														selectClassNamePrefix={'user-role'}
														disableSearch={true}
													/>
												</Box>
											</Box>
											<Box className='bulk-user-popup-actions'>
												<OKRButton
													className='btn-link'
													text={t('cancel')}
													handleClick={() => setOpenChangeRole(false)}
												/>
												<OKRButton className='btn-primary' text={t('update')} handleClick={() => handleUpdateRole()} />
											</Box>
										</Box>
									</ClickAwayListener>
								</Box>
							) : (
								<></>
							)}
						</ListItem>
						{/* <ListItem>
							<OKRButton icon={<ReportingToIcon />} title={t('changeReportingLabel')} className='action-btn'></OKRButton>
						</ListItem> */}
						<ListItem>
							<OKRButton
								icon={<UnLockIcon />}
								title={t('unlockLabel')}
								handleClick={() => handleUnlockUser()}
								className='action-btn'
							></OKRButton>
						</ListItem>
						<ListItem className={open ? 'active-whiteColor' : ''}>
							<OKRButton
								icon={<KababIcon />}
								title={t('moreAction')}
								handleClick={handleClick}
								className='action-btn'
							></OKRButton>
						</ListItem>
					</List>
					<PopperMenu
						anchorEl={anchorEl}
						open={open}
						popperPlacement={'right'}
						handleClose={handleClose}
						{...props}
						children={
							<>
								{checkPermission(getPermissionResult?.employeePermissions, deleteUsers) ? (
									<>
										<ListItem
											onClick={() => {
												setOpenDeleteDialog(true);
												handleClose();
											}}
										>
											<ListItemAvatar>
												<DeleteIcon />
											</ListItemAvatar>
											<ListItemText primary={t('delete')} />
										</ListItem>
									</>
								) : (
									<></>
								)}
							</>
						}
					></PopperMenu>
				</Box>
			</Box>

			{/* Confirm delete dialog box */}
			<DialogComponent
				module='confirmation'
				modalOpen={openDeleteDialog}
				handleCloseModal={handleDialogCancelClick}
				matchString={Enums.DELETE_TEXT}
				handleConfirmClick={handleDeleteUser}
				headingText={t('deletingUser')}
				subHeading={t('userNotLogin')}
			/>
		</Fragment>
	);
};
