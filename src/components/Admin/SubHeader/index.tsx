import { Box, Button, ListItem, ListItemAvatar, ListItemText } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { checkPermission } from '../../../config/rolePermission';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { addNewRole, addNewUsers } from '../AdminConstant';
import { AdminListingTabs } from '../AdminListingTabs';
import { PopperMenu } from '../CommonComponent/PopperMenu';
import { CreateUser } from '../User/CreateUser/CreateUser';
import { AddRoleIcon, AddUserIcon } from '../svg/CommonSvgIcon';

export const SubHeader: React.FC<any> = (props) => {
	const { tabSelected, handleMenuClick, getPermissionResult, openCreateUserDrawer } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const { t } = useTranslation();

	useEffect(() => {
		if (tabSelected) {
			setAnchorEl(null);
			setOpen(false);
		}
	}, [tabSelected]);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = (e: any) => {
		setAnchorEl(null);
		setOpen(false);
	};
	return (
		<Box className='page-subheader'>
			<Box className='page-subheader-inner'>
				<AdminListingTabs tabSelected={props.tabSelected} handleTabChange={props.handleTabChange} {...props} />

				{(tabSelected === 1 || tabSelected === 0) && (
					<Box className='page-subheader-right'>
						{checkPermission(getPermissionResult?.employeePermissions, addNewUsers) ||
						checkPermission(getPermissionResult?.employeePermissions, addNewRole) ? (
							<>
								<Button className={open ? 'add-btn active' : 'add-btn'} color='primary' onClick={handleClick}>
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
													onClick={(e: any) => {
														handleClose(e);
														handleMenuClick(e, 'addNewUsers');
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

											{checkPermission(getPermissionResult?.employeePermissions, addNewRole) ? (
												<ListItem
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
					</Box>
				)}
			</Box>
			{openCreateUserDrawer && <CreateUser {...props} handleMenuClick={handleMenuClick} />}
		</Box>
	);
};
