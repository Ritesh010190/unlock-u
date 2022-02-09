import { Box, Tabs, Tab, Typography, FormLabel, Avatar, Chip } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelectLoadMore } from '../../CommonComponent/MultiSelectLoadMore';
import { ManageUserDrawerForm } from '../../AddRolePermission/ManageUserDrawerForm';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import { CameraIcon, NoOrgImgIcon } from '../../svg/CommonSvgIcon';
import { ErrorIcon, TeamsIcon } from '../../svg/formElementIcons';
import '../../styles/textInlineEdit.scss';
import { QuickSearchPopover } from '../../CommonComponent/QuickSearchPopover';
import { getUserName } from '../../../../config/utils';

export const AddTeamForm: React.FC<any> = (props) => {
	const {
		selectedAddNewUserTab,
		handleTabChange,
		getParentTeam,
		teamFormData,
		setTeamFormData,
		handleDeleteUser,
		searchUser,
		handleAssignModal,
		searchEmployeeText,
		assignedUser,
		showImageEditor,
		editForm,
	} = props;
	const { t } = useTranslation();
	const [teamsOptions, setTeamsOptions] = useState<any>([]);
	const [inlineEdit, setInlineEdit] = React.useState(false);

	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	useEffect(() => {
		setInlineEdit(!editForm);
	}, [editForm]);

	const setTeamFieldData = (field: string, value: any) => {
		setTeamFormData({ ...teamFormData, [field]: value });
		//setFormError({ ...formError, [field]: '' });
		//setFormEdited(true);
	};

	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('teamDetailsLabel')} value={0} {...a11yProps(0)} />
				{assignedUser.length > -1 && <Tab label={`${t('manageMembers')}`} value={1} {...a11yProps(1)} />}
			</Tabs>

			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{selectedAddNewUserTab === 0 && (
						<>
							<Box className='drawer-input-field'>
								<Box className='user-team-detail'>
									<div className='team-logo-wrapper' id='team-avatar' onClick={() => showImageEditor(true)}>
										{teamFormData.teamName ? (
											<Avatar id='team-logo' className='team-logo ' key={`user-icon-`} src={''}>
												{teamFormData.teamName
													? getUserName({
															firstName: '',
															lastName: '',
															fullName: teamFormData.teamName || '',
													  })
													: ''}
											</Avatar>
										) : (
											<Avatar id='team-logo' className='team-logo no-org-image' key={`user-icon-`} src={''}>
												<NoOrgImgIcon />
											</Avatar>
										)}
										<div className='camera-icon'>
											<label htmlFor='file-input' className='upload-image-label'>
												<CameraIcon />
											</label>
										</div>
									</div>
									<Box className='team-info'>
										<TextInlineEdit
											{...props}
											inlineEdit={inlineEdit}
											setInlineEdit={setInlineEdit}
											parentName={teamFormData.teamName}
											updateValue={(value: any) => {
												setTeamFieldData('teamName', value);
											}}
											errorText={t('teamFieldValidationText')}
										/>
										<QuickSearchPopover
											{...props}
											leader={teamFormData.teamLeaderId}
											onSelectedUser={(user: any) => {
												setTeamFieldData('teamLeaderId', user);
											}}
										/>
									</Box>
								</Box>
							</Box>
							<Box className={`drawer-input-field drawer-input-field-col2`}>
								<Box className={`field-col2 helperText-bottom`}>
									<FormLabel>
										<TeamsIcon />
										{t('parentTeamLabel')}
									</FormLabel>
									{
										<MultiSelectLoadMore
											key={'parentId'}
											id='team-id-dropdown'
											selectedOptions={teamFormData.parentId}
											optionsList={teamsOptions}
											onSelectOption={(value: any) => {
												setTeamFieldData('parentId', value);
											}}
											fieldMap={{
												label: 'teamName',
												value: 'teamId',
												imagePath: 'logoImagePath',
												secondaryText: 'teamHeadName',
												count: 'employeeCount',
											}}
											placeHolder={t('searcTeamLabel')}
											isMulti={true}
											isSingleSelection={true}
											getOptions={getParentTeam}
											closeMenuOnSelect={true}
											selectClassName={'select-search-dropdown select-search-team-dropdown select-search-icon'}
											selectClassNamePrefix={'react-select'}
											//error={(formError[userDataFields.parentId] && formError[userDataFields.parentId]) || ''}
											/*helperText={
										formError[userDataFields.parentId] &&
										formError[userDataFields.parentId] && (
											<>
												<ErrorIcon />
												{(formError[userDataFields.parentId] && formError[userDataFields.parentId]) || ''}
											</>
										)
									}*/
										/>
									}
									<Typography className='short-des-text'>{t('parentTeamShortText')}</Typography>
								</Box>
							</Box>

							<Box className='drawer-blue-bg-full'>
								<Box className='drawer-form-fields-group'>
									<Box className='drawer-input-field'>
										<UserAvatarGroup
											{...props}
											subTitle={t('addMembersLabel')}
											helpText={t('addMembersShortText')}
											handleAddUserClick={handleAssignModal}
											assignedUserDetails={
												assignedUser.length > 0 && assignedUser.map((item: any, index: number) => item)
											}
										/>
									</Box>
								</Box>
							</Box>
						</>
					)}
					{selectedAddNewUserTab === 1 && (
						<ManageUserDrawerForm
							t={t}
							{...props}
							searchEmployeeText={searchEmployeeText}
							searchUser={searchUser}
							handleAssignModal={handleAssignModal}
							handleDeleteUser={handleDeleteUser}
						/>
					)}
				</form>
			</Box>
		</Fragment>
	);
};
