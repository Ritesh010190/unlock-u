import { Box, Collapse, Switch, TextField, Typography, Tabs, Tab, Grid, Tooltip, List, ListItem, Avatar } from '@material-ui/core';
import React, { useState, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@material-ui/core';
import '../styles/formElements.scss';
import { AddIconSvg, DashIcon } from '../svg/CommonSvgIcon';
import { UserAvatarGroup } from '../CommonComponent/UserAvatarGroup';
import SfEditor from '../CommonComponent/SfEditor/SfEditor';
import { AddStatusIcon, ErrorIcon, RoleIcon } from '../svg/formElementIcons';
import { OKRButton } from '../../Common/OKRButton';
import { CrossIcon, SortingIcon } from '../svg/CommonSvgIcon';
import { getUserName } from '../../../config/utils';

const RolePermissionDrawerForm: React.FC<any> = (props: any) => {
	const {
		handleChangeValue,
		handleDescription,
		roleData,
		formError,
		handleAssignModal,
		trimValueOnBlur,
		assignedUser,
		selectedRoleTab,
		handleTabChange,
		currentRole,
		handleDeleteUser,
		handleSortData,
		searchUser,
		searchEmployeeText,
		isEditRole,
	} = props;
	const { t } = useTranslation();
	const [collape, setCollapse] = useState<boolean>(true);
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	const handleDescriptionToggle = () => {
		setCollapse(!collape);
	};

	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedRoleTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={isEditRole ? t('editRoleDetails') : t('roleDetail')} value={0} {...a11yProps(0)} />
				{(assignedUser.length > 0 || props.isEditRole) && (
					<Tab
						label={`${t('manageUser')} 
							${assignedUser.length > 0 ? '(' : ''}${assignedUser.length > 0 ? assignedUser.length : ''}${assignedUser.length > 0 ? ')' : ''}`}
						value={1}
						{...a11yProps(1)}
					/>
				)}
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{selectedRoleTab === 0 && (
						<>
							<Box className='drawer-input-field'>
								<TextField
									id='roleName'
									className='field-col1'
									label={
										<>
											<RoleIcon />
											{t('roleNameLabel')}
										</>
									}
									placeholder={t('rolePlaceholder')}
									error={formError?.roleName}
									value={roleData.roleName}
									name='roleName'
									helperText={
										formError?.roleName && (
											<>
												<ErrorIcon />

												{formError?.roleName}
											</>
										)
									}
									onChange={handleChangeValue}
									onBlur={trimValueOnBlur}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{ 'aria-label': t('rolePlaceholder'), disableUnderline: true }}
								/>
							</Box>

							<Box className='drawer-input-field'>
								<Button id='toggleButton' className='btn-small-text desc-btn-link' onClick={handleDescriptionToggle}>
									{collape ? <DashIcon /> : <AddIconSvg />}
									{t('objectiveDescLabel')}
								</Button>
								<Collapse in={collape}>
									<Box className='drawer-desc-field'>
										<SfEditor
											placeholder={t('objectiveDescPlaceholder')}
											value={roleData.roleDescription}
											handleEditorChange={(value: string) => {
												handleDescription(value);
											}}
										/>
									</Box>
								</Collapse>
							</Box>
							<Box className='drawer-input-field'>
								<Grid className='status-field' component='label' container alignItems='center' spacing={1}>
									<Grid item>
										<Tooltip title={`${assignedUser.length > 0 ? t('msgStatus') : ''}`} arrow>
											<span>
												<AddStatusIcon />
												{t('statusLabel')}
											</span>
										</Tooltip>
									</Grid>
									<Grid item>
										<Box className={assignedUser.length > 0 ? 'disableStatus' : ''}>
											<Switch
												id='roleStatus'
												name='isActive'
												disabled={assignedUser.length > 0}
												checked={roleData.isActive}
												onChange={handleChangeValue}
												inputProps={{ 'aria-label': 'controlled' }}
											/>
										</Box>
									</Grid>
								</Grid>
							</Box>
							<Box className='drawer-input-field drawer-input-blug-bg'>
								<UserAvatarGroup
									{...props}
									assignedUserDetails={
										assignedUser && assignedUser.length > 0 && assignedUser.map((item: any, index: number) => item)
									}
									handleAddUserClick={handleAssignModal}
								/>
							</Box>
							<Box className='note-text'>
								<Typography variant='subtitle1'>
									<strong>{t('note')}</strong> {t('emailNotify')}
								</Typography>
							</Box>
						</>
					)}

					{selectedRoleTab === 1 && (
						<Fragment>
							<h2>Manage User</h2>
							<OKRButton
								className='btn-primary'
								text={t('addBtn')}
								handleClick={handleAssignModal}
							/>

							<Box className='users-listing'>
								<Box className='users-list-head'>
									<List component='ul' disablePadding>
										<ListItem className='user-col1'>
											<Typography variant='subtitle2' className={'sortTitle'}>
												{/* <span
													className={`sortable-label ${
														props.currentSort === 'label' && props.sortOrder === 'desc' ? 'desc' : ''
													}`}
												>
													<span className='txt-wrap' onClick={() => handleSortData('label')}>
														{t('nameLabel')} <SortingIcon />
													</span>
												</span> */}
											</Typography>
										</ListItem>
										<ListItem className='user-col2'>
											{/* <Typography variant='subtitle2' className={'sortTitle'}>
												<span
													className={`sortable-label ${
														props.currentSort === 'email' && props.sortOrder === 'desc' ? 'desc' : ''
													}`}
												>
													<span className='txt-wrap' onClick={(e) => handleSortData('emailId')}>
														{t('emailLabel')} <SortingIcon />
													</span>
												</span>
											</Typography> */}
										</ListItem>
									</List>
								</Box>

								<TextField onChange={searchUser} value={searchEmployeeText}/>

								<Box className='users-list-content'>
									{assignedUser.length > 0 && 
										assignedUser.map((item: any, index: number) => (
											<Box className='users-list-row' key={index}>
												<List component='ul' disablePadding>
													<ListItem className='user-col1'>
														<Avatar
															className='avatar-default'
															key={`user-icon-${item.employeeId}`}
															src={item.imagePath || ''}
														>
															{getUserName({
																firstName: item.firstName || '',
																lastName: item.lastName || '',
																fullName: item.label || '',
															})}
														</Avatar>
														<Box className='user-info'>
															<Typography variant='h4'>{item.firstName} {item.lastName}</Typography>
															<Typography variant='subtitle2'>{item.designation}</Typography>
														</Box>
													</ListItem>
													<ListItem className='user-col2'>
														<Typography variant='h4'>{item?.emailId}</Typography>
														<OKRButton
															icon={<CrossIcon />}
															className={'btn-cross'}
															handleClick={(e) => handleDeleteUser(e, index)}
														/>
													</ListItem>
												</List>
											</Box>
										))}
								</Box>
							</Box>
						</Fragment>
					)}
				</form>
			</Box>
		</Fragment>
	);
};

export default RolePermissionDrawerForm;
