import { Box, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { OKRButton } from '../../../Common/OKRButton';
import { KababIcon, TickIcon, UnLockIcon } from '../../svg/CommonSvgIcon';
import { RoleIcon } from '../../svg/formElementIcons';
import { useTranslation } from 'react-i18next';
import '../../styles/bulkUserEdit.scss';
import { USER_ROLE_ID } from '../../../../config/users';
import { Enums } from '../../../../config/enums';
import { useSnackbar } from 'notistack';
import { PopperMenu } from '../../CommonComponent/PopperMenu';
import { checkPermission } from '../../../../config/rolePermission';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';
import { deleteUsers } from '../../AdminConstant';
import { DialogComponent } from '../../CommonComponent/DialogComponent';
import { ChangeBulkRole } from './ChangeBulkRole';

export const BulkUserEdit: React.FC<any> = (props) => {
	const { checkedUser, rolesDataResult, getActiveRoles, getPermissionResult } = props;
	const { t } = useTranslation();
	const [open, setOpen] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState(null);
	const [openChangeRole, setOpenChangeRole] = useState<boolean>(false);
	const [rolesOptions, setRolesOptions] = useState<any>([]);
	const [selectedRole, setSelectedRole] = useState(0);
	const [openDialog, setOpenDialog] = useState({ type: '', open: false, id: 0 });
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

	const handleUpdateRole = async (roleId: number) => {
		const employeeIds = checkedUser.map((item: any) => {
			return item.empployeeId;
		});
		const data = { roleId: roleId, employeeIds: employeeIds };
		const response = await props.changeUsersRole(data);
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
		setOpenDialog({ type: '', open: false, id: 0 });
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

	const handleConfirmClick = () => {
		if (openDialog.type === 'delete') {
		} else if (openDialog.type === 'unlock') {
		} else if (openDialog.type === 'changeRole') {
			handleUpdateRole(openDialog.id);
		}
	};

	const handleDialogCancelClick = () => {
		if (openDialog.type === 'changeRole') {
		}
		setOpenDialog({ type: '', open: false, id: 0 });
	};

	//returns Heading and sub Heading Text
	const getDialogHeading = (type: any, head: boolean = true) => {
		if (type === 'delete') {
			return head ? t('deletingUser') : t('userNotLogin');
		} else if (type === 'unlock') {
			return head ? t('unlockUsersLabel') : t('lockUsersFor48H');
		}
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
						<ListItem>
							<OKRButton
								icon={<RoleIcon />}
								title={t('changeRoleLabel')}
								handleClick={() => setOpenChangeRole(true)}
							></OKRButton>
							{openChangeRole ? (
								<ChangeBulkRole
									{...props}
									t={t}
									rolesOptions={rolesOptions}
									selectedRole={selectedRole}
									setSelectedRole={setSelectedRole}
									confirmUpdate={(value: any) => setOpenDialog({ type: 'changeRole', open: true, id: value })}
									setOpenChangeRole={setOpenChangeRole}
								/>
							) : (
								<></>
							)}
						</ListItem>
						{/* <ListItem>
							<OKRButton icon={<ReportingToIcon />} title={t('changeReportingLabel')}></OKRButton>
						</ListItem> */}
						<ListItem>
							<OKRButton
								icon={<UnLockIcon />}
								title={t('unlockLabel')}
								handleClick={() => handleUnlockUser()}
							></OKRButton>
						</ListItem>
						<ListItem>
							<OKRButton icon={<KababIcon />} title={t('moreAction')} handleClick={handleClick}></OKRButton>
						</ListItem>
					</List>
					<PopperMenu
						anchorEl={anchorEl}
						open={open}
						handleClose={handleClose}
						{...props}
						children={
							<>
								{checkPermission(getPermissionResult?.employeePermissions, deleteUsers) ? (
									<>
										<ListItem onClick={() => setOpenDialog({ type: 'delete', open: true, id: 0 })}>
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
				module={openDialog.type === 'changeRole' ? 'information' : 'confirmation'}
				message={openDialog.type === 'changeRole' ? t('unlockUsersFor48H') : ''}
				modalOpen={openDialog.open}
				handleCloseModal={handleDialogCancelClick}
				matchString={
					openDialog.type === 'delete' ? Enums.DELETE_TEXT : openDialog.type === 'unlock' ? Enums.UNLOCK_TEXT : ''
				}
				handleConfirmClick={handleConfirmClick}
				headingText={getDialogHeading(openDialog.type, true)}
				subHeading={getDialogHeading(openDialog.type, false)}
			/>
		</Fragment>
	);
};
