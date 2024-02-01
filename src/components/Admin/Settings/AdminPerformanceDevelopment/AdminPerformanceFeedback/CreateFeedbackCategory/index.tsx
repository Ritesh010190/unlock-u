import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../../../Admin/CommonComponent/MainDrawer';
import { CreateAdminFeedbackDrawer } from './CreateAdminFeedbackDrawer';

export const CreateFeedbackcategory: React.FC<any> = (props: any) => {
	const { handleAdminFeedbackDrawerClose } = props;
	const { t } = useTranslation();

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
						<CreateAdminFeedbackDrawer {...props} />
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
