import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import { ManageScaleTab } from './ManageScaleTab';

export const ManageScale: React.FC<any> = (props: any) => {
	const { openManageScaleDrawer, setOpenManageScaleDrawer, manageScaleTabSelected, setManageScaleTabSelected } = props;
	const { t } = useTranslation();
	const handleDrawerClose = (event: any, type: string) => {
		setOpenManageScaleDrawer(false);
	};
	return (
		<MainDrawer
			open={openManageScaleDrawer}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('Manage Scale')}
			//loader={ratingFormLoader}
			children={
				<Box className='drawer-inner-content'>
					<ManageScaleTab
						manageScaleTabSelected={manageScaleTabSelected}
						setManageScaleTabSelected={setManageScaleTabSelected}
						{...props}
					/>
				</Box>
			}
			saveButtonText={t('saveBtn')}
			rightCloseBtn={false}
			isSaveDraft={false}
			isSaveButtonVisible={false}
			//isSaveButtonDisabled={loader}
			//isDraftButtonDisabled={loader}
			handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
			handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
			handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'draft')}
		/>
	);
};
