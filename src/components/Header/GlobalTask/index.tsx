import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { TasksIcon } from '../../../config/svg/CommonSvg';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { GlobalTaskDrawer } from './GlobalTaskDrawer';
import { useDispatch, useSelector } from 'react-redux';
import { globalTaskDrawer } from '../../../action/common';
import { removeLocalStorageItem } from '../../../services/StorageService';

export const GlobalTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [showAlertDialog, setShowAlertDialog] = useState<boolean>(false);
	const [isUnsavedTask, setIsUnsavedTask] = useState<boolean>(false);
	const { globalTaskDrawerOpen } = useSelector((state: any) => state.commonReducer);

	/**Global Task Drawer Reducer */
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		if (isUnsavedTask) {
			setShowAlertDialog((prev) => !prev);
		} else {
			dispatch(globalTaskDrawer(false, false));
		}
	};

	const handleClickGlobalTask = (event: any) => {
		removeLocalStorageItem('globalTaskSourceId');
		dispatch(globalTaskDrawer(true, false));
	};

	/**Global Task Unsaved Dialog */
	const handleDialogCancelClick = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			dispatch(globalTaskDrawer(false, false));
		} else {
			setShowAlertDialog((prev) => !prev);
		}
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
						<GlobalTaskDrawer
							{...props}
							showAlertDialog={showAlertDialog}
							handleDialogCancelClick={handleDialogCancelClick}
							setIsUnsavedTask={setIsUnsavedTask}
						/>
					</Box>
				}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>
		</Fragment>
	);
};
