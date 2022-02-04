import { Box, Tabs, Tab, Typography, FormLabel } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';

import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';
import { TeamsIcon } from '../../svg/formElementIcons';

export const AddTeamForm: React.FC<any> = (props) => {
	const { selectedAddNewUserTab, handleTabChange, listOrgResult, fetchOrganizationsList, teamFormData, setTeamFormData, } = props;
	const { t } = useTranslation();
	const [teamsOptions, setTeamsOptions] = useState<any>([]);

	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}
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
				<Box className={`drawer-input-field drawer-input-field-col2`}>
							<Box
								className={`field-col2 `}
							>
								<FormLabel>
									<TeamsIcon />
									{t('teamsLabel')}
								</FormLabel>
								<MultiSelect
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
									//showNoOptions={emptyRecords.team === true}
									fetchAsyncData={false}
									isSingleSelection={true}
									performSearch={(searchText: string) => {
									
									}}
									
									closeMenuOnSelect={true}
									labelTemplate={'teamAvatarLabel'}
									selectClassName={'select-search-dropdown select-search-team-dropdown'}
									selectClassNamePrefix={'react-select'}
									//error={(formError[userDataFields.teamId] && formError[userDataFields.teamId]) || ''}
									/*helperText={
										formError[userDataFields.teamId] &&
										formError[userDataFields.teamId] && (
											<>
												<ErrorIcon />
												{(formError[userDataFields.teamId] && formError[userDataFields.teamId]) || ''}
											</>
										)
									}*/
								/>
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
