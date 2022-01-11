import React, { Fragment, useState, useRef, useEffect } from 'react';
import { Avatar, Box, ListItem, ListItemAvatar, ListItemText, TextField, Tooltip, Typography } from '@material-ui/core';
import '../styles/rolesPage.scss';
import { OKRButton } from '../../Common/OKRButton';
import {
	KababIcon,
	EditIcon,
	ManageUserIcon,
	CloneIcon,
	DeleteIcon,
	UserAvtarIcon,
	SettingIcon,
} from './../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { PopperMenu } from '../CommonComponent/PopperMenu';
import { AvatarGroup } from '@material-ui/lab';
import { Enums } from '../../../config/enums';
import { DescriptionTooltip } from '../CommonComponent/DescriptionTooltip';
import { checkPermission } from '../../../config/rolePermission';
import { deleteRole, editExistingRole } from './../AdminConstant';

export const RoleCard: React.FC<any> = (props) => {
	const {
		handleManageUsersTab,
		handleEditRole,
		roleDetail,
		getPermissionResult,
		clonedRoleId,
		setClonedRoleId,
		activeRoleId,
	} = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const [roleName, setRoleName] = useState<string>(roleDetail.roleName);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};

	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	const { t } = useTranslation();
	const saveRoleName = () => {
		if (roleName && roleName.trim() !== '' && roleName.trim() !== roleDetail.roleName.trim()) {
			props.updateRoleName({ roleId: roleDetail.roleId, roleName: roleName });
		} else if (roleName.trim() === '') {
			setRoleName(roleDetail.roleName);
		}
	};

	return (
		<Box className='role-card'>
			<Box className='role-head'>
				<Box className='role-head-left'>
					<Box className='role-title'>
						<Typography variant='h3' className='extra-bold-font'>
							{roleDetail.roleName.substring(0, Enums.MAX_LENGTH_ROLE_NAME)}
							<Tooltip
								{...(roleDetail.roleId === activeRoleId ? { open: true } : {})}
								title={roleDetail.roleId === clonedRoleId ? `${t('manageDetailAndUsers')}` : `${t('clickEditText')}`}
								placement={roleDetail.roleId === clonedRoleId ? 'top-start' : 'top-end'}
								classes={{ popper: roleDetail.roleId === clonedRoleId ? 'tooltip-admin-layout1' : '' }}
								arrow
							>
								<TextField
									key={roleDetail.roleId}
									placeholder=''
									fullWidth
									inputProps={{ maxLength: Enums.MAX_LENGTH_ROLE_NAME }}
									InputLabelProps={{
										shrink: true,
									}}
									className={
										clonedRoleId === roleDetail.roleId ? 'role-title-text-field opacity1' : 'role-title-text-field'
									}
									disabled={props.isDefault === true}
									value={roleName}
									onChange={(e: any) => {
										setRoleName(e.target.value);
									}}
									onKeyDown={(e: any) => {
										if (e.key === 'Enter') {
											saveRoleName();
										}
									}}
									onBlur={(e: any) => {
										saveRoleName();
										setClonedRoleId(0);
									}}
									autoFocus={roleDetail.roleId === clonedRoleId}
								/>
							</Tooltip>
						</Typography>
						{roleDetail.roleDescription !== '' && (
							<DescriptionTooltip
								{...props}
								name={roleDetail.roleName || ''}
								description={roleDetail.roleDescription || ''}
							/>
						)}
					</Box>
				</Box>
				<Box className={`role-head-right ${open ? 'active' : ''}`}>
					{checkPermission(getPermissionResult?.employeePermissions, editExistingRole) ? (
						<OKRButton
							className='edit-role-btn'
							handleClick={() => handleEditRole(roleDetail)}
							icon={<EditIcon />}
							title={t('editDetailsTooltipText')}
						/>
					) : (
						<></>
					)}

					{checkPermission(getPermissionResult?.employeePermissions, editExistingRole) ||
					checkPermission(getPermissionResult?.employeePermissions, deleteRole) ? (
						<OKRButton className='role-menu-btn' handleClick={handleClick} icon={<KababIcon />} />
					) : (
						<></>
					)}

					<PopperMenu
						anchorEl={anchorEl}
						open={open}
						handleClose={handleClose}
						{...props}
						children={
							<>
								{checkPermission(getPermissionResult?.employeePermissions, editExistingRole) ? (
									<>
										<ListItem onClick={() => handleEditRole(roleDetail)}>
											<ListItemAvatar>
												<SettingIcon />
											</ListItemAvatar>
											<ListItemText primary={t('editDetailsTooltipText')} />
										</ListItem>
										<ListItem onClick={() => handleManageUsersTab(roleDetail)}>
											<ListItemAvatar>
												<ManageUserIcon />
											</ListItemAvatar>
											<ListItemText primary={t('addManageUsers')} />
										</ListItem>
									</>
								) : (
									<></>
								)}

								{/* {checkPermission(getPermissionResult?.employeePermissions, deleteRole) ? ( */}
								<ListItem disabled={!roleDetail.isEditable} onClick={() => props.handleCloneRole(roleDetail)}>
									<ListItemAvatar>
										<CloneIcon />
									</ListItemAvatar>
									{!roleDetail.isEditable ? (
										<Tooltip title={`${t('ceoCloneMsg')}`} placement='top-end' arrow>
											<ListItemText primary={t('cloneThisRole')} />
										</Tooltip>
									) : (
										<ListItemText primary={t('cloneThisRole')} />
									)}
								</ListItem>
								{/* ) : (
										<></>
								)} */}

								{checkPermission(getPermissionResult?.employeePermissions, deleteRole) ? (
									<ListItem onClick={() => props.handleDeleteRole(roleDetail)}>
										<ListItemAvatar>
											<DeleteIcon />
										</ListItemAvatar>
										<ListItemText primary={t('delete')} />
									</ListItem>
								) : (
									<></>
								)}
							</>
						}
					></PopperMenu>
				</Box>
			</Box>
			<Box className='role-content'>
				<Box
					className='user-avatar-count'
					onClick={() =>
						checkPermission(getPermissionResult?.employeePermissions, editExistingRole)
							? handleManageUsersTab(roleDetail)
							: {}
					}
				>
					<AvatarGroup max={1}>
						<Avatar alt='User Avtar'>
							<UserAvtarIcon />
						</Avatar>
						<Avatar alt='Remy Sharp'>{roleDetail.totalAssignedEmployees}</Avatar>
					</AvatarGroup>
				</Box>
				<Box className='role-status'>
					<Typography variant='subtitle2' className={roleDetail.isActive ? '' : 'inactive'}>
						{roleDetail.isActive ? t('activeLabel') : t('inactiveLabel')}
					</Typography>
				</Box>
			</Box>
		</Box>
	);
};
