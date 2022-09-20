import React, { useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { ImportOKR } from '.';

export const ImportOkrsDrawer: React.FC<any> = (props) => {
	const { t, openImportDrawer, loader, handleImportDrawerClose } = props;
	const [okrKrSelectionData, setOkrKrSelectionData] = useState<any>({});
	const [tabSelected, setTabSelected] = React.useState<Number>();

	const handleImportDrawerAction = (event: any, type: string) => {
		if (tabSelected === 2 && Object.keys(okrKrSelectionData).length > 0) {
			handleImportDrawerClose(okrKrSelectionData, type);
		} else {
			handleImportDrawerClose({}, 'cancel');
		}
	};
	return <OKRDrawer
		open={openImportDrawer}
		loader={loader}
		transitionDuration={{ enter: 500, exit: 1000 }}
		drawerClassName={'main-drawer-panel main-drawer-titlepanel '}
		headerTitle={t('importOkrsLevel')}
		children={
			<Box className='drawer-inner-content'>
				<Box className='drawer-content-panel'>
					<ImportOKR
						{...props}
						okrKrSelectionData={okrKrSelectionData}
						setOkrKrSelectionData={setOkrKrSelectionData}
						tabSelected={tabSelected}
						setTabSelected={setTabSelected}
					/>
				</Box>
			</Box>
		}
		moreButton={false}
		handleDrawerClose={(event) => handleImportDrawerAction(event, 'cancel')}
		handleSaveClick={(event) => handleImportDrawerAction(event, 'save')}
		handleCancelClick={(event) => handleImportDrawerAction(event, 'cancel')}
	/>
};
