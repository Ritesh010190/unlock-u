import React, { useState, useRef, Fragment } from 'react';
import '../../../styles/rolesList.scss';
import {
	Typography,
	ListItem,
	List,
	ListItemText,
	Button,
	Checkbox,
	Popper,
	Grow,
	ClickAwayListener,
	Paper,
	MenuList,
	MenuItem,
	Table,
	TableRow,
	TableBody,
	TableHead,
	TableCell,
} from '@material-ui/core';
import { SortIcon, KebabIcon } from '../../../config/svg/CommonSvg';
import AlertDialog from '../../Common/Dialog';
import { useTranslation } from 'react-i18next';

const MenuPopper = (props) => {
	const { handleMenuClick, role } = props;
	const { t } = useTranslation();
	const [openMenu, setOpenMenu] = useState({ open: false, role: {} });
	const anchorRef = useRef(null);
	const handleClick = (event) => {
		event.preventDefault();
		event.stopPropagation();
		setOpenMenu({ role, open: true });
	};
	const handleClose = (event) => {
		event.preventDefault();
		event.stopPropagation();
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpenMenu({ open: false, role: {} });
	};
	const handleMenuItemClick = (event, roleType, role) => {
		handleClose(event);
		handleMenuClick(event, roleType, role);
	};

	return (
		<Fragment>
			<Button
				ref={anchorRef}
				aria-controls={openMenu.open ? 'menu-list-grow' : undefined}
				aria-haspopup='true'
				className='more-option'
				onClick={handleClick}
			>
				<KebabIcon />
			</Button>
			{openMenu.open && (
				<Popper
					className='popper-menu-list'
					open={openMenu.open}
					anchorEl={anchorRef.current}
					transition
					anchorOrigin={{
						vertical: 'bottom',
						horizontal: 'right',
					}}
					placement='bottom-end'
				>
					{({ TransitionProps }) => (
						<Grow {...TransitionProps}>
							<Paper>
								<ClickAwayListener onClickAway={handleClose}>
									<MenuList autoFocusItem={openMenu.open} id='role-list-grow'>
										<MenuItem onClick={(e) => handleMenuItemClick(e, 'editRole', openMenu.role)}>
											{t('editLabel')}
										</MenuItem>
										<MenuItem onClick={(e) => handleMenuItemClick(e, 'assignRole', openMenu.role)}>
											{t('assignUser')}
										</MenuItem>
										{openMenu.role.roleId !== 3 && (
											<MenuItem onClick={(e) => handleMenuItemClick(e, 'updateStatus', openMenu.role)}>
												{openMenu.role.status ? t('inactiveLabel') : t('activeLabel')}
											</MenuItem>
										)}
									</MenuList>
								</ClickAwayListener>
							</Paper>
						</Grow>
					)}
				</Popper>
			)}
		</Fragment>
	);
};

export default function RoleList(props) {
	const {
		listMasterData,
		rolePermissionData,
		openDrawer,
		updateRoleStatus,
		sortRoleList,
		updateRolePermission,
		sortOrder,
	} = props;
	const { t } = useTranslation();
	const [modalProps, setModalProps] = useState({ open: false, message: '', roleDetail: {} });

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			updateRoleStatus(modalProps.roleDetail);
		}
		setModalProps({ open: false, message: '', roleDetail: {} });
	};

	const handleMenuClick = (e, type, roleDetail) => {
		if (type === 'editRole') {
			openDrawer(e, type, roleDetail);
		} else if (type === 'assignRole') {
			openDrawer(e, type, roleDetail);
		} else if (type === 'updateStatus') {
			if (roleDetail.status) {
				setModalProps({
					open: true,
					roleDetail: roleDetail,
					message: t('inactivateUserAlert'),
				});
			} else {
				setModalProps({ open: true, roleDetail: roleDetail, message: t('activateUserAlert') });
			}
		} else if (type === 'updatePermission') {
			updateRolePermission(roleDetail, e.target.checked);
		}
	};

	const getPermissionStatus = (permissions, perId) => {
		return permissions.find((item) => item.permissionId === perId && item.status);
	};

	return (
		<Fragment>
			<div className='role-listing-head scrollbar'>
				<div className='list-main-wrapper'>
					<div className='list-inner-wrapper'>
						<Typography variant='h5' className={`sortTitle ${sortOrder}`} onClick={(e) => sortRoleList(e, 'roleName')}>
							<span className='sortable-label'>
								{t('roleNameLabel')} <SortIcon />
							</span>
						</Typography>
						<div className='list-wrapper'>
							<List className=''>
								{rolePermissionData.map((role, idx) => (
									<ListItem className={role.status ? `role-col${idx + 1}` : `role-col${idx + 1} disabled`}>
										<ListItemText>
											<MenuPopper key={`role-col${idx + 1}`} role={role} handleMenuClick={handleMenuClick} />
											<Typography variant='h3'>{role.roleName}</Typography>
											<Typography variant='body2'>{role.roleDescription}</Typography>
											<Button className='active'>{role.status ? t('activeLabel') : t('inactiveLabel')}</Button>
											<Button className='users'>
												<span className='bold'>{role.totalAssignedUsers}</span> {t('RoleListUsers')}
											</Button>
										</ListItemText>
									</ListItem>
								))}
							</List>
						</div>
					</div>
					<div className='checklist-inner-wrapper scrollbar'>
						<div className='inner-view-wrapper'>
							<div className='listing-table'>
								<Table aria-label='simple table'>
									<TableHead>
										<TableRow>
											{listMasterData.permissionMasters &&
												listMasterData.permissionMasters.map((per, idx) => <TableCell>{per.permission}</TableCell>)}
										</TableRow>
									</TableHead>

									<TableBody>
										{rolePermissionData.map((role) => (
											<TableRow>
												{listMasterData.permissionMasters.map((per) => (
													<TableCell align='right'>
														<Checkbox
															checked={getPermissionStatus(role.permission, per.permissionId)}
															color='primary'
															inputProps={{ 'aria-label': 'secondary checkbox' }}
															onChange={(e) =>
																handleMenuClick(e, 'updatePermission', {
																	roleId: role.roleId,
																	permissionId: per.permissionId,
																})
															}
														/>
													</TableCell>
												))}
											</TableRow>
										))}
									</TableBody>
								</Table>
							</div>
						</div>
					</div>
				</div>
			</div>

			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
