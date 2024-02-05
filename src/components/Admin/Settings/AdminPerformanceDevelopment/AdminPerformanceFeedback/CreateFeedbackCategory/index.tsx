import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../../../Admin/CommonComponent/MainDrawer';
import { CreateAdminFeedbackDrawer } from './CreateAdminFeedbackDrawer';

export const CreateFeedbackcategory: React.FC<any> = (props: any) => {
	const { handleAdminFeedbackDrawerClose, addFeedbackCategoryDrawer } = props;
	const { t } = useTranslation();

	const defaultPostData: any = {
		feedbackCategoryId: 0,
		feedbackTypeId: 0,
		name: '',
		description: '',
		timeframe: 3,
		timeframeType: 1,
		timeframeDuration: 0,
		reminderDuration: 0,
		isDefault: true,
		isEnabled: true,
	};
	const [createEditData, setCreateEditData] = useState<any>(defaultPostData);
	const [errorObjectData, setErrorObjectData] = useState<any>({});

	/*useEffect(() => {
		if (addFeedbackCategoryDrawer.typeData) {
			setCreateEditData({...defaultPostData, feed})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addFeedbackCategoryDrawer]);*/

	const updateFieldData = (name: string, value: any) => {
		setCreateEditData({ ...createEditData, [name]: value });
	};
	return (
		<>
			<MainDrawer
				open={true}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={<Typography variant='h2'>{t('addCategory')}</Typography>}
				rightCloseBtn={false}
				drawerClassName={'main-drawer-panel main-drawer-titlepanel'}
				//loader={loader}
				saveButtonText={t('submit')}
				children={
					<Box className='drawer-inner-content'>
						<CreateAdminFeedbackDrawer
							{...props}
							updateFieldData={updateFieldData}
							createEditData={createEditData}
							errorObjectData={errorObjectData}
							setErrorObjectData={setErrorObjectData}
						/>
					</Box>
				}
				handleDrawerClose={(event: any) => handleAdminFeedbackDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleAdminFeedbackDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleAdminFeedbackDrawerClose(event, 'cancel')}
				//isSaveButtonDisabled={isSaveDisabled}
			/>
		</>
	);
};
