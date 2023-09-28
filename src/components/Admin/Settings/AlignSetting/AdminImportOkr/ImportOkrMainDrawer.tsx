import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import '../../../../../styles/pages/admin/settings/default-okr/copyDefaultOkrDrawer.scss';
import { ImportAdminOkr } from './ImportAdminOkr';

export const ImportOkrMainDrawer: React.FC<any> = (props) => {
	const { open, setOpenImportOkr } = props;
	const { t } = useTranslation();

	const [mainTabSelected, setMainTabSelected] = useState<any>(0);
	const handleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setMainTabSelected(newValue);
	};
	const handleDrawerCloseClick = (event: any, type: any) => {
		setOpenImportOkr(false);
	};

	return (
		<Fragment>
			<MainDrawer
				open={open}
				drawerClassName={'main-drawer-panel'}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('defaultOkrs')}
				children={
					<Box className='drawer-inner-content'>
						<ImportAdminOkr mainTabSelected={mainTabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
				}
				saveButtonText={t('importBtnLevel')}
				handleDrawerClose={(event: any) => handleDrawerCloseClick(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerCloseClick(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerCloseClick(event, 'close')}
				isFooterVisible={true}
				isSaveButtonVisible={true}
			/>
		</Fragment>
	);
};
