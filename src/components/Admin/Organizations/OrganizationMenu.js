import React, { useState } from 'react';
import { MenuItem, Popper, Grow, Paper, ClickAwayListener, MenuList } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import AlertDialog from '../../Common/Dialog';
import { checkPermission } from '../../../config/rolePermission';
import { EditOrganization } from './EditOrganization/EditOrganization';
import { createTeams, editMainOrganization, editTeams, teamsPermissionModule } from '../AdminConstant';
export default function OrganizationMenu(props) {
	const { open, handleClose, anchorEl, currentOrg, openDrawer, getPermissionResult } = props;
	const { t } = useTranslation();
	const openOrgDrawer = (type, header, item) => {
		handleClose();
		openDrawer(type, header, item);
	};
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '' });
	const [openEditOrgDrawer, setOpenEditOrgDrawer] = useState(false);

	const handleAddNewUser = (e) => {
		if (props.licenseDetails && props.licenseDetails.isAddUserAllow) {
			openOrgDrawer('addUser', 'Add User', currentOrg);
		} else {
			setModalProps({
				open: true,
				type: 'addUser',
				isCancel: true,
				message: props.licenseDetails && props.licenseDetails.note,
			});
		}
	};
	const handleCloseModal = () => {
		setModalProps({ open: false, type: '', message: '' });
	};
	const handleMenuClick = (e, type) => {
		if (type === 'editOrg') {
			setOpenEditOrgDrawer(true);
		}
	};
	return (
		<>
			<Popper
				className='popper-menu-list'
				open={open}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'right',
				}}
				anchorEl={anchorEl}
				transition
				placement='bottom-end'
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<ClickAwayListener onClickAway={handleClose}>
							<Paper>
								<MenuList autoFocusItem={open} id='menu-list-grow'>
									{checkPermission(getPermissionResult.employeePermissions, editMainOrganization) &&
									currentOrg.parentId === 0 ? (
										<MenuItem onClick={(e) => handleMenuClick(e, 'editOrg')}>{t('editLabel')}</MenuItem>
									) : checkPermission(getPermissionResult.employeePermissions, editTeams) &&
									  currentOrg.parentId !== 0 ? (
										<MenuItem onClick={() => openOrgDrawer('editChild', 'Edit Child', currentOrg)}>
											{t('editLabel')}
										</MenuItem>
									) : (
										<></>
									)}
									{checkPermission(getPermissionResult.employeePermissions, createTeams) ? (
										<MenuItem onClick={() => openOrgDrawer('addChild', 'Add Child', currentOrg)}>
											{t('addChildLabel')}
										</MenuItem>
									) : (
										<></>
									)}
									<MenuItem onClick={(e) => handleAddNewUser(e)}>{t('addUsers')}</MenuItem>
								</MenuList>
							</Paper>
						</ClickAwayListener>
					</Grow>
				)}
			</Popper>
			{modalProps.open && (
				<AlertDialog
					module='user'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
					isCancel={true}
				/>
			)}
			{openEditOrgDrawer && (
				<EditOrganization {...props} handleMenuClick={handleMenuClick} openEditOrgDrawer={openEditOrgDrawer} />
			)}
		</>
	);
}
