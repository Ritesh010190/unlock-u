import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../Admin/CommonComponent/MainDrawer';
import { CreateFeedbackDrawer } from './CreateFeedbackDrawer';

export const CreateFeedback: React.FC<any> = (props: any) => {
	const { feedbackFormType, loader, setLoader, pipFormEditDetails, openCreatePipForm, setOpenFeedbackDrawer } = props;

	const { t } = useTranslation();
	const handleFeedbackDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		setOpenFeedbackDrawer({
			open: false,
			pipFormEditDetails: null,
		});
	};
	return (
		<MainDrawer
			open={openCreatePipForm?.open}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={<Typography variant='h2'>Feedback</Typography>}
			rightCloseBtn={false}
			drawerClassName={'main-drawer-panel main-drawer-titlepanel'}
			//loader={loader}
			saveButtonText={t('saveBtn')}
			children={
				<Box className='drawer-inner-content'>
					<CreateFeedbackDrawer />
				</Box>
			}
			handleDrawerClose={(event: any) => handleFeedbackDrawerClose(event, 'close')}
			handleSaveClick={(event: any) => handleFeedbackDrawerClose(event, 'save')}
			handleCancelClick={(event: any) => handleFeedbackDrawerClose(event, 'cancel')}
		/>
	);
};
