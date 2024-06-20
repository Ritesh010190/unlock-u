import { Box } from '@material-ui/core';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';

export const TeamProgressDrawer = (props: any) => {
	const { openPeopleProgress, handlePeopleProgressClose } = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);

	return (
		<MainDrawer
			open={openPeopleProgress}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('performanceSnapshot')}
			loader={loader}
			children={<Box className='drawer-inner-content'></Box>}
			isFooterVisible={false}
			rightCloseBtn={true}
			drawerClassName={'main-drawer-panel main-drawer-titlepanel drawer-no-footer'}
			handleDrawerClose={(event: any) => handlePeopleProgressClose(event, 'close')}
			handleSaveClick={(event: any) => handlePeopleProgressClose(event, 'save')}
			handleCancelClick={(event: any) => handlePeopleProgressClose(event, 'cancel')}
		/>
	);
};
