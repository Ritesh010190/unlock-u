import { Box, Tabs, Tab, Typography, Avatar, Chip, FormLabel } from '@material-ui/core';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import '../../styles/textInlineEdit.scss';
import { CameraIcon, CrossIcon, EditIcon } from '../../svg/CommonSvgIcon';
import { LeaderIcon, TeamsIcon } from '../../svg/formElementIcons';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';

export const AddTeamForm: React.FC<any> = (props) => {
	const { selectedAddNewUserTab, handleTabChange } = props;
	const { t } = useTranslation();
	const [inlineEdit, setInlineEdit] = React.useState(false);

	const handleClick = () => {
		setInlineEdit(true);
	};

	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	const handleDelete = () => {};
	const teamsOptions = [
		{ label: 'Albania', value: 355 },
		{ label: 'Argentina', value: 54 },
	];

	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('teamDetailsLabel')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-input-field'>
						<Box className='user-team-detail'>
							<div className='team-logo-wrapper' id='team-avatar'>
								{/*'no-org-image' for no image <NoOrgImgIcon /> */}
								{/* <Avatar className='team-logo no-org-image' key={`user-icon-`} src={''}>
								
									<NoOrgImgIcon />
								</Avatar> */}
								<Avatar className='team-logo ' key={`user-icon-`} src={''}>
									GM
								</Avatar>
								<div className='camera-icon'>
									<label htmlFor='file-input' className='upload-image-label'>
										<CameraIcon />
									</label>
									<input
										className='upload-image-file-input'
										accept='image/x-png,image/gif,image/jpeg'
										type='file'
										id='file-input'
									></input>
								</div>
							</div>
							<Box className='team-info'>
								<Box className='title-inline-field'>
									{!inlineEdit && (
										<Box className='title-field'>
											<Typography variant='h4'>
												Accounts and Finance
												<OKRButton
													handleClick={(e) => handleClick()}
													className='editIcon'
													icon={<EditIcon />}
													title={t('editTitleLabel')}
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
										/>
									)}
								</Box>
								<Box className='leader-detail'>
									<OKRButton className='btn-link' icon={<LeaderIcon />} text={'Leader'} />
									<Chip
										avatar={<Avatar>MN</Avatar>}
										label='Kristin Watson'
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

					<Box className='drawer-input-field drawer-input-field-col2'>
						<Box className={`field-col2 `}>
							<FormLabel>
								<TeamsIcon />
								{t('parentTeamLabel')}
							</FormLabel>
							<MultiSelect
								key={'teamId'}
								id='parent-team-dropdown'
								//	selectedOptions={getUserFieldData(userDataFields.teamId)}
								optionsList={teamsOptions}
								customFilter={(option: any, searchText: any) => {
									if (searchText.length >= 3 && option.label.toLowerCase().includes(searchText.toLowerCase())) {
										return true;
									}
								}}
								placeHolder={<>Search Team</>}
								isMulti={true}
								noOptionsMessage={<NoSearchRecord />}
								fetchAsyncData={false}
								isSingleSelection={true}
								performSearch={(searchText: string) => {}}
								closeMenuOnSelect={true}
								labelTemplate={'teamAvatarLabel'}
								selectClassName={'select-search-dropdown select-search-team-dropdown'}
								selectClassNamePrefix={'react-select'}
								error={''}
								helperText={''}
								disableSearch={true}
							/>
							<MultiSelect
								key={'rolesIdDropdownxfdf'}
								id='roles-id-dropdown'
								//selectedOptions={getUserFieldData(userDataFields.roleId)}
								optionsList={teamsOptions}
								//onSelectOption={(value: any) => {}}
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
								labelTemplate={'teamAvatarLabel'}
								isMulti={false}
								selectClassName={'select-search-dropdown select-search-team-dropdown'}
								selectClassNamePrefix={'react-select'}
								//disableSearch={true}
								error={''}
								helperText={''}
							/>
							<Typography className='short-des-text'>{t('parentTeamShortText')}</Typography>
						</Box>
					</Box>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-input-field'>
							<UserAvatarGroup
								{...props}
								subTitle={t('addMembersLabel')}
								helpText={t('addMembersShortText')}
								addMember={true}
							/>
						</Box>
					</Box>
				</form>
			</Box>
		</Fragment>
	);
};
