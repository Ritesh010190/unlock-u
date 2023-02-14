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
import AlertDialog from '../../Common/Dialog';

export const GlobalTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [isUnsavedTask, setIsUnsavedTask] = useState<boolean>(false);
	const { globalTaskDrawerOpen } = useSelector((state: any) => state.commonReducer);
	const [modalPropsAlert, setModalPropsAlert] = useState({
		open: false,
		data: null,
		message: '',
		type: 0,
		value: '',
	});

	/**Global Task Drawer Reducer */
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		if (isUnsavedTask) {
			setModalPropsAlert({
				...modalPropsAlert,
				open: true,
				message: t('unSavedItemAlert'),
				type: 1, //Drawer Close
			});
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
		debugger;
		e.preventDefault();
		if (type === 1) {
			if (modalPropsAlert.type === 1 || modalPropsAlert.type === 4) {
				setIsUnsavedTask(false);
				dispatch(globalTaskDrawer(false, false));
			}
		}
		setModalPropsAlert({
			...modalPropsAlert,
			open: false,
			message: '',
			type: 0,
			value: '',
		});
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
				rightCloseBtn={true}
				drawerClassName={'main-drawer-panel main-drawer-no-footer'}
				//loader={loader}
				children={
					<Box className='drawer-inner-content'>
						<GlobalTaskDrawer {...props} isUnsavedTask={isUnsavedTask} setIsUnsavedTask={setIsUnsavedTask} />
					</Box>
				}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>

			{modalPropsAlert.open && (
				<AlertDialog
					message={modalPropsAlert.message}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={modalPropsAlert.open}
				/>
			)}
		</Fragment>
	);
};
