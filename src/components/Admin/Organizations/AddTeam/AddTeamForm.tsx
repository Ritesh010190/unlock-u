import { Box, Tabs, Tab, Typography, FormLabel, Avatar, Chip } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { ManageUserDrawerForm } from '../../AddRolePermission/ManageUserDrawerForm';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';

import { CameraIcon, CrossIcon, EditIcon, NoOrgImgIcon } from '../../svg/CommonSvgIcon';
import { ErrorIcon, LeaderIcon, TeamsIcon } from '../../svg/formElementIcons';
import '../../styles/textInlineEdit.scss';
import { ImageEditor } from './../ImageEditor';

export const AddTeamForm: React.FC<any> = (props) => {
	const {
		selectedAddNewUserTab,
		handleTabChange,
		listOrgResult,
		fetchOrganizationsList,
		teamFormData,
		setTeamFormData,
		handleDeleteUser,
		searchUser,
		handleAssignModal,
		searchEmployeeText,
		assignedUser,
	} = props;
	const { t } = useTranslation();
	const [teamsOptions, setTeamsOptions] = useState<any>([]);
	const [isImageEditor, setIsImageEditor] = useState(false);

	const [inlineEdit, setInlineEdit] = React.useState(false);

	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}
	const handleDelete = () => {};
	const handleClick = () => {
		setInlineEdit(true);
	};
	useEffect(() => {
		if (!listOrgResult || listOrgResult.length === 0) {
			fetchOrganizationsList();
		}
		if (listOrgResult) {
			if (listOrgResult.entityList && listOrgResult.entityList.length > 0) {
				setTeamsOptions(
					listOrgResult.entityList.map((orgData: any) => {
						return {
							...orgData,
							label: orgData.organisationName,
							value: orgData.organisationId,
							imagePath: orgData.orgLogo,
							secondaryText: orgData.organisationHead,
							count: orgData.employeeCount,
						};
					})
				);
			}
		}
	}, [listOrgResult]);
	const setTeamFieldData = (field: string, value: any) => {
		setTeamFormData({ ...teamFormData, [field]: value });
		//setFormError({ ...formError, [field]: '' });
		//setFormEdited(true);
	};

	const showImageEditor = (open: any) => {
		setIsImageEditor(open);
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
						<Fragment>
							{isImageEditor ? (
								<ImageEditor
									{...props}
									imagePath={``}
									showImageEditor={showImageEditor}
									updateImageDataImagePath={() => {}}
									handleFileChange={() => {}}
									removeLogo={() => {}}
								/>
							) : (
								<>
									<Box className='drawer-input-field'>
										<Box className='user-team-detail'>
											<div className='team-logo-wrapper' id='team-avatar'>
												{/*'no-org-image' for no image <NoOrgImgIcon /> */}
												{/* <Avatar id='team-logo' className='team-logo no-org-image' key={`user-icon-`} src={''}>
								
									<NoOrgImgIcon />
								</Avatar> */}
												<Avatar id='team-logo' className='team-logo ' key={`user-icon-`} src={''}>
													GM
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
																Strategy Execution Management Inc Strategy Strategy Execution hz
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
													<OKRButton id='leader-btn' className='btn-link' icon={<LeaderIcon />} text={'Leader'} />
												</Box>
											</Box>
										</Box>
									</Box>
									<Box className={`drawer-input-field drawer-input-field-col2`}>
										<Box className={`field-col2 `}>
											<FormLabel>
												<TeamsIcon />
												{t('parentTeamLabel')}
											</FormLabel>
											{/* <MultiSelect
									key={'teamId'}
									id='team-id-dropdown'
									selectedOptions={teamFormData.teamId}
									optionsList={teamsOptions}
									onSelectOption={(value: any) => {
										setTeamFieldData('teamId', value);
									}}
									customFilter={(option: any, searchText: any) => {
										if (searchText.length >= 3 && option.label.toLowerCase().includes(searchText.toLowerCase())) {
											return true;
										}
									}}
									placeHolder={t('assignTeam')}
									isMulti={true}
									noOptionsMessage={<NoSearchRecord />}
									showNoOptions={emptyRecords.team === true}
									fetchAsyncData={false}
									isSingleSelection={true}
									performSearch={(searchText: string) => {}}
									closeMenuOnSelect={true}
									labelTemplate={'teamAvatarLabel'}
									selectClassName={'select-search-dropdown select-search-team-dropdown'}
									selectClassNamePrefix={'react-select'}
									error={(formError[userDataFields.teamId] && formError[userDataFields.teamId]) || ''}
									helperText={
										formError[userDataFields.teamId] &&
										formError[userDataFields.teamId] && (
											<>
												<ErrorIcon />
												{(formError[userDataFields.teamId] && formError[userDataFields.teamId]) || ''}
											</>
										)
									}
								/> */}
											<Typography className='short-des-text'>{t('parentTeamShortText')}</Typography>
										</Box>
									</Box>

									<Box className='drawer-blue-bg-full'>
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
								</>
							)}
						</Fragment>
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
