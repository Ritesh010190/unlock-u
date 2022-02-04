import { Box, Tabs, Tab } from '@material-ui/core';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { ManageUserDrawerForm } from '../../AddRolePermission/ManageUserDrawerForm';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';

export const AddTeamForm: React.FC<any> = (props) => {
	const { handleDeleteUser, searchUser, selectedAddNewUserTab, handleTabChange, handleAssignModal, searchEmployeeText, assignedUser } = props;
	const { t } = useTranslation();

	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}

	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('teamDetailsLabel')} value={0} {...a11yProps(0)} />
				{(assignedUser.length > -1) && (
					<Tab
						label={`${t('manageMembers')}`}
						value={1}
						{...a11yProps(1)}
					/>
				)}
			</Tabs>
			{selectedAddNewUserTab === 0 && (
				<Box className='drawer-tabs-panel'>
					<form className='drawer-form-fields' noValidate autoComplete='off'>
						<Box className='drawer-blue-bg-full'>
							<Box className='drawer-input-field'>
								<UserAvatarGroup
									{...props}
									subTitle={t('addMembersLabel')}
									helpText={t('addMembersShortText')}
									addMember={true}
									handleAddUserClick={handleAssignModal}
								/>
							</Box>
						</Box>
					</form>
				</Box>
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
		</Fragment>
	);
};
