import React, { useEffect } from 'react';
import { MenuItem, Popper, Grow, Paper, ClickAwayListener, MenuList } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export default function OrganizationMenu(props) {
	const { open, handleClose, anchorEl, currentOrg, openDrawer } = props;
	const { t } = useTranslation();
	const openOrgDrawer = (type, header, item) => {
		handleClose();
		openDrawer(type, header, item);
	};

	return (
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
								{currentOrg.parentId === 0 ? (
									<MenuItem onClick={() => openOrgDrawer('editOrg', 'Edit Organization', currentOrg)}>
										{t('editLabel')}
									</MenuItem>
								) : (
									<MenuItem onClick={() => openOrgDrawer('editChild', 'Edit Child', currentOrg)}>
										{t('editLabel')}
									</MenuItem>
								)}
								{/** <MenuItem onClick={() => openOrgDrawer('addParent', 'Add Parent', currentOrg)}>Add Parent</MenuItem> **/}
								<MenuItem onClick={() => openOrgDrawer('addChild', 'Add Child', currentOrg)}>
									{t('addChildLabel')}
								</MenuItem>
								<MenuItem onClick={() => openOrgDrawer('addUser', 'Add User', currentOrg)}>{t('addUsers')}</MenuItem>
							</MenuList>
						</Paper>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
}
