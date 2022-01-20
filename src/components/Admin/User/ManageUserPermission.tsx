import { Box } from '@material-ui/core';
import React, { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../CommonComponent/MainDrawer';
import { MaangeUserPermissionForm } from './MaangeUserPermissionForm';

export const ManageUserPermission: React.FC<any> = (props) => {
	const { openManageUserPermDrawer } = props;
	const [openDrawer, setOpenDrawer] = useState<boolean>(false);
	const { t } = useTranslation();

	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		setOpenDrawer(!openManageUserPermDrawer);
	};
	return (
		<Fragment>
			<MainDrawer
				open={openManageUserPermDrawer}
				headerTitle={t('manageUserLabel')}
				transitionDuration={{ enter: 500, exit: 1000 }}
				children={
					<Box className='drawer-inner-content'>
						<MaangeUserPermissionForm {...props} />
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
