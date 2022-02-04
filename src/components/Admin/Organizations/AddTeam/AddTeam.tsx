import { Box } from '@material-ui/core';
import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import { AddTeamForm } from './AddTeamForm';

export const AddTeam: React.FC<any> = (props) => {
	const { openAddTeamDrawer, handleMenuClick } = props;
	const { t } = useTranslation();
	const [selectedAddNewUserTab, setselectedAddNewUserTab] = useState<any>(0);
	const [teamFormData, setTeamFormData] = useState<any>({});
	const [formError, setFormError] = useState<any>({});
	const [formEdited, setFormEdited] = useState<boolean>(false);
	/**
	 * Handle drawer actions
	 */
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		if (type === 'save') {
		} else if (type === 'cancel' || type === 'close') {
			handleMenuClick(event, 'addNewTeam');
		}
	};
	/**
	 * Handle Role detail and Manage User tab change
	 * @param event HTML Event
	 * @param newValue Number
	 */
	const handleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setselectedAddNewUserTab(newValue);
	};
	return (
		<Fragment>
			<MainDrawer
				open={openAddTeamDrawer}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('addTeamLabel')}
				children={
					<Box className='drawer-inner-content'>
						<AddTeamForm
							{...props}
							selectedAddNewUserTab={selectedAddNewUserTab}
							handleTabChange={handleTabChange}
							setTeamFormData={setTeamFormData}
							teamFormData={teamFormData}
						/>
					</Box>
				}
				saveButtonText={t('saveBtn')}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>
		</Fragment>
	);
};
