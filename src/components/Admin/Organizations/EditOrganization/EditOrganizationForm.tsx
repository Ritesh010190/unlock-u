import { Box, Tabs, Tab, Typography, FormLabel, Avatar, Chip, TextField } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { ManageUserDrawerForm } from '../../AddRolePermission/ManageUserDrawerForm';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import { CameraIcon, CrossIcon, EditIcon, NoOrgImgIcon } from '../../svg/CommonSvgIcon';
import { CalendarIcon, CheckInReminderIcon, ErrorIcon, LeaderIcon, TeamsIcon } from '../../svg/formElementIcons';
import '../../styles/textInlineEdit.scss';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../../../config/utils';

export const EditOrganizationForm: React.FC<any> = (props) => {
	const {
		selectedAddNewUserTab,
		handleTabChange,
		listOrgResult,
		fetchOrganizationsList,
		handleDeleteUser,
		searchUser,
		handleAssignModal,
		searchEmployeeText,
		assignedUser,
		showImageEditor,
		cycleMasterData,
		getCyclesData,
		onCycleSelect,
		currentOrg,
	} = props;
	const { t } = useTranslation();
	const [inlineEdit, setInlineEdit] = React.useState(false);

	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}
	const handleDelete = () => { };
	const handleClick = () => {
		setInlineEdit(true);
	};
	useEffect(() => {
		if (!listOrgResult || listOrgResult.length === 0) {
			fetchOrganizationsList();
		}
	}, [listOrgResult]);

	const options = [
		{
			"cycleId": 1,
			"cycleName": "Monthly",
			"value": 1,
			"label": "Monthly",
		},
		{
			"cycleId": 2,
			"cycleName": "ByMonthly",
			"value": 2,
			"label": "ByMonthly",
		},
		{
			"cycleId": 3,
			"cycleName": "Quarterly",
			"value": 3,
			"label": "Quarterly",
		},
		{
			"cycleId": 4,
			"cycleName": "HalfYearly",
			"value": 4,
			"label": "HalfYearly",
		},
		{
			"cycleId": 5,
			"cycleName": "Annually",
			"value": 5,
			"label": "Annually",
		},
		{
			"cycleId": 6,
			"cycleName": "ThreeYears",
			"value": 6,
			"label": "ThreeYears",
		}
	];

	const [selectedOption, setSelectedOption] = useState(null);

	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('editOrgDetailsLabel')} value={0} {...a11yProps(0)} />
				{assignedUser.length > -1 && <Tab label={`${t('manageMembers')}`} value={1} {...a11yProps(1)} />}
			</Tabs>

			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{selectedAddNewUserTab === 0 && (
						<>
							<Box className='drawer-input-field'>
								<Box className='user-team-detail'>
									<div className='team-logo-wrapper' id='team-avatar'>
										{/*'no-org-image' for no image <NoOrgImgIcon /> */}
										{/* <Avatar id='team-logo' className='team-logo no-org-image' key={`user-icon-`} src={''}>
								
									<NoOrgImgIcon />
								</Avatar> */}
										<Avatar
											id='team-logo'
											className='team-logo'
											key={`user-icon-${currentOrg.id}`}
											src={currentOrg.orgLogo}>
											{getUserName({
												firstName: '',
												lastName: '',
												fullName: currentOrg.organisationName,
											})}
										</Avatar>
										<div className='camera-icon' onClick={() => showImageEditor(true)}>
											<label htmlFor='file-input' className='upload-image-label'>
												<CameraIcon />
											</label>
										</div>
									</div>
									<Box className='team-info'>
										<Box className='title-inline-field'>
											{!inlineEdit && (
												<Box className='title-field' id='title-field'>
													<Typography variant='h4'>
														{currentOrg.organisationName}
														<OKRButton
															handleClick={(e) => handleClick()}
															className='editIcon'
															icon={<EditIcon />}
															title={t('editTitleLabel')}
															tooltipPlacement={'top'}
														/>
													</Typography>
												</Box>
											)}
											{inlineEdit && (
												<TextInlineEdit
													id='team-name-inline'
													{...props}
													inlineEdit={inlineEdit}
													setInlineEdit={setInlineEdit}
													errorText={t('teamFieldValidationText')}
												/>
											)}
										</Box>
										<Box className='leader-detail'>
											{/* <OKRButton id='leader-btn' className='btn-link' icon={<LeaderIcon />} text={'Leader'} /> */}
											<Chip
												avatar={
													<Avatar
														src={currentOrg.headImage || ''}>
														{getUserName({
															firstName: '',
															lastName: '',
															fullName: currentOrg.organisationHead,
														})}
													</Avatar>}
												label={currentOrg.organisationHead}
												className='chip-avatar'
												deleteIcon={
													<span>
														<CrossIcon />
													</span>
												}
												onDelete={handleDelete}
											/>
										</Box>
									</Box>
								</Box>
							</Box>

							<Box className='drawer-blue-bg-full'>
								<Box className='drawer-form-fields-group'>
									<Box className='drawer-input-field drawer-input-field-col2'>
										<Box className={`field-col2`}>
											<FormLabel>
												<CalendarIcon />
												{t('timeFrameLabel')}
											</FormLabel>
											<MultiSelect
												key={'rolesIdDropdown'}
												id='roles-id-dropdown'
												//selectedOptions={getUserFieldData(userDataFields.roleId)}
												optionsList={options}
												onSelectOption={(value: any) => {
													onCycleSelect(value);
												}}
												customFilter={(option: any, searchText: any) => {
													if (option.label.toLowerCase().includes(searchText.toLowerCase())) {
														return true;
													}
												}}
												placeHolder={t('timeFramePlaceholdar')}
												noOptionsMessage={<NoSearchRecord />}
												//showNoOptions={emptyRecords.roleId === true}
												fetchAsyncData={false}
												isSingleSelection={false}
												performSearch={() => { }}
												closeMenuOnSelect={true}
												labelTemplate={'onlyLabel'}
												isMulti={false}
												selectClassName={`dropdown-default-wrapper`}
												selectClassNamePrefix={'dropdown-default'}
												disableSearch={true}
											/>
										</Box>
									</Box>
									<Box className='drawer-input-field drawer-input-field-col2'>
										<Box className='field-col2'>
											<TextField
												id='gracePeriod'
												className=''
												label={
													<Fragment>
														<CheckInReminderIcon />
														{t('gracePeriodLabel')}
													</Fragment>
												}
												placeholder={t('gracePeriodPlaceholdar')}
												value={'0 Days'}
												name='gracePeriod'
												InputLabelProps={{
													shrink: true,
												}}
												type="number"
												InputProps={{ 'aria-label': t('gracePeriodPlaceholdar'), disableUnderline: true }}
											/>
											<Typography className='short-des-text'>{t('gracePeriodShortText')}</Typography>
										</Box>
									</Box>
								</Box>
								<Box className='drawer-form-fields-group'>
									<Box className='drawer-input-field drawer-input-field-col2'>
										<Box className='field-col2'>
											<TextField
												id='cadencsNotification'
												className=''
												label={
													<Fragment>
														<CheckInReminderIcon />
														{t('cadencsNotificationLabel')}
													</Fragment>
												}
												placeholder={t('cadencsNotificationPlaceholdar')}
												value={'7 days'}
												name='cadencsNotification'
												InputLabelProps={{
													shrink: true,
												}}
												InputProps={{ 'aria-label': t('cadencsNotificationPlaceholdar'), disableUnderline: true }}
											/>
											<Typography className='short-des-text'>{t('cadencsNotificationShortText')}</Typography>
										</Box>
									</Box>
								</Box>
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
