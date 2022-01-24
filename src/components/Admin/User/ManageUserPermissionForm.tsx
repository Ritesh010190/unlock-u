import React, { Fragment, useEffect, useState } from 'react';
import { Box, Tabs, Tab, Collapse, List, Checkbox, Typography, Link, ListItem, Avatar } from '@material-ui/core';
import { CheckedIcon, UnCheckedIcon } from '../svg/formElementIcons';
import { useTranslation } from 'react-i18next';
import { ResetIcon, RightArrowIcon } from '../svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { MultiSelect } from '../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../CommonComponent/NoSearchRecord';
import { USER_ROLE_ID } from '../../../config/users';
import '../styles/manageUserPermissionDrawer.scss';

export const ManageUserPermissionForm: React.FC<any> = (props) => {
	const { rolesDataResult, getActiveRoles } = props;
	const [selectedRole, setSelectedRole] = useState(0);
	const [rolesOptions, setRolesOptions] = useState<any>([]);
	const { t } = useTranslation();
	const [open, setOpen] = useState(false);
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
	const handleManagePermission = () => {
		setOpen((prev) => !prev);
	};
	return (
		<Fragment>
			<Tabs className='admin-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={'Permission'} value={0} />
			</Tabs>

			<Box className='drawer-tabs-panel'>
				<Box className='mng-perm-top'>
					<Box className='user-detail'>
						<Avatar className='user-avatar' key={`user-icon-`}>
							{'GM'}
						</Avatar>
						<Box className='user-info'>
							<Typography variant='h4'>Isaac Oluwatemilorun</Typography>
							<Typography variant='subtitle2'>Nursing Assistant</Typography>
						</Box>
					</Box>
					<Box className='user-role-detail'>
						<Box className='user-role-dropdown'>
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
								selectClassName={'user-role-dropdown user-role-dropdown-nobg'}
								selectClassNamePrefix={'user-role'}
								disableSearch={true}
							/>
						</Box>
						<Box className='role-description'>
							<Typography>
								The CEO role has the same permission level as the User role & can access and manage limited set of
								permission in admin.
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='user-permissions-panel'>
					<Box className='user-permissions-list'>
						<Box className='user-permissions-head'>
							<Typography variant='h5'>{t('userPermissionsLabel')}</Typography>
							<Link>
								<ResetIcon />
								{t('resetAllLabel')}
							</Link>
						</Box>
						<Box className='permission-collapsible'>
							<Box className='permission-collapsible-body'>
								<Box className='permission-collapsible-head' onClick={handleManagePermission}>
									<Box className='permission-collapsible-head-content'>
										<Box className='rotating-arrow'>
											<RightArrowIcon />
										</Box>
										<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
										<Box>
											<Typography variant='body1'>General</Typography>
											<Typography className='subtitle3'>General description here</Typography>
										</Box>
									</Box>
									<OKRButton className='reset-btn' icon={<ResetIcon />} />
								</Box>
								<Collapse className='permission-collapsible-content' in={open} timeout='auto' unmountOnExit>
									<List>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
									</List>
								</Collapse>
							</Box>
							<Box className='permission-collapsible-body'>
								<Box className='permission-collapsible-head' onClick={handleManagePermission}>
									<Box className='permission-collapsible-head-content'>
										<Box className='rotating-arrow'>
											<RightArrowIcon />
										</Box>
										<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
										<Box>
											<Typography variant='body1'>General</Typography>
											<Typography className='subtitle3'>General description here</Typography>
										</Box>
									</Box>
									<OKRButton className='reset-btn' icon={<ResetIcon />} />
								</Box>
								<Collapse className='permission-collapsible-content' in={open} timeout='auto' unmountOnExit>
									<List>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
									</List>
								</Collapse>
							</Box>
							<Box className='permission-collapsible-body'>
								<Box className='permission-collapsible-head' onClick={handleManagePermission}>
									<Box className='permission-collapsible-head-content'>
										<Box className='rotating-arrow'>
											<RightArrowIcon />
										</Box>
										<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
										<Box>
											<Typography variant='body1'>General</Typography>
											<Typography className='subtitle3'>General description here</Typography>
										</Box>
									</Box>
									<OKRButton className='reset-btn' icon={<ResetIcon />} />
								</Box>
								<Collapse className='permission-collapsible-content' in={open} timeout='auto' unmountOnExit>
									<List>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
										<ListItem>
											<Checkbox checkedIcon={<CheckedIcon />} icon={<UnCheckedIcon />} />
											<Typography variant='subtitle1'> View Organization Management page</Typography>
										</ListItem>
									</List>
								</Collapse>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};
