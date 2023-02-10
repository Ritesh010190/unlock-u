import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { TasksIcon } from '../../../config/svg/CommonSvg';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { GlobalTaskDrawer } from './GlobalTaskDrawer';
import { useDispatch, useSelector } from 'react-redux';
import { globalTaskDrawer, showLoader } from '../../../action/common';
import { removeLocalStorageItem } from '../../../services/StorageService';

export const GlobalTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	/**Global Task Drawer Reducer */
	const { globalTaskDrawerOpen } = useSelector((state: any) => state.commonReducer);
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		dispatch(globalTaskDrawer(false, false));
	};
	const handleClickGlobalTask = (event: any) => {
		removeLocalStorageItem('globalTaskSourceId');
		dispatch(globalTaskDrawer(true, false));
	};

	return (
		<Fragment>
			<OKRButton
				className='global-task-btn'
				icon={<TasksIcon />}
				title={t('globalTasks')}
				handleClick={handleClickGlobalTask}
			/>
			<MainDrawer
				open={globalTaskDrawerOpen}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('globalTasks')}
				//rightCloseBtn={true}
				drawerClassName={'main-drawer-panel main-drawer-no-footer'}
				//loader={loader}
				children={
					<Box className='drawer-inner-content'>
						<GlobalTaskDrawer {...props} />
					</Box>
				}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>
		</Fragment>
	);
};
