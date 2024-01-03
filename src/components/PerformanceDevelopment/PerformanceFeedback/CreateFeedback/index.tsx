import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../Admin/CommonComponent/MainDrawer';
import { useSnackbar } from 'notistack';

export const CreateFeedbackDrawer: React.FC<any> = (props: any) => {
	const { openFeedbackDrawer, setOpenFeedbackDrawer } = props;

	const { t } = useTranslation();
	const handleFeedbackDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		setOpenFeedbackDrawer(false);
	};
	return (
		<MainDrawer
			open={openFeedbackDrawer}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={<Typography>Feedback</Typography>}
			rightCloseBtn={false}
			drawerClassName={'main-drawer-panel '}
			//loader={loader}
			saveButtonText={t('Save')}
			children={
				<Box className='drawer-inner-content'>
					<Typography>Test</Typography>
				</Box>
			}
			handleDrawerClose={(event: any) => handleFeedbackDrawerClose(event, 'close')}
			handleSaveClick={(event: any) => handleFeedbackDrawerClose(event, 'save')}
			handleCancelClick={(event: any) => handleFeedbackDrawerClose(event, 'cancel')}
		/>
	);
};
