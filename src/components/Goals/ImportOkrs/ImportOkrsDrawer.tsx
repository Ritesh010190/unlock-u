import React, { useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { ImportOKR } from '.';
import AlertDialog from '../../Common/Dialog';

export const ImportOkrsDrawer: React.FC<any> = (props) => {
	const { t, openImportDrawer, loader, handleImportDrawerClose } = props;
	const [okrKrSelectionData, setOkrKrSelectionData] = useState<any>({});
	const [tabSelected, setTabSelected] = React.useState<Number>();
	const [modalProps, setModalProps] = useState({
		open: false,
		data: null,
		message: '',
		type: '',
	});

	const handleImportDrawerAction = (event: any, type: string) => {
		if (tabSelected === 2 && Object.keys(okrKrSelectionData).length > 0) {
			if (type === 'cancel') {
				setModalProps({
					...modalProps,
					open: true,
					message: t('unSavedItemAlert'),
					type: 'import',
				});
			} else {
				handleImportDrawerClose(okrKrSelectionData, type);
			}
		} else {
			handleImportDrawerClose({}, 'cancel');
		}
	};

	const handleCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			setOkrKrSelectionData({});
			handleImportDrawerClose({}, 'cancel');
		}
		setModalProps({
			...modalProps,
			open: false,
		});
	};

	return (
		<>
			<OKRDrawer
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
				isSaveButtonDisabled={tabSelected === 2 && Object.keys(okrKrSelectionData).length === 0}
				moreButton={false}
				saveButtonText={t('importBtnLevel')}
				handleDrawerClose={(event) => handleImportDrawerAction(event, 'cancel')}
				handleSaveClick={(event) => handleImportDrawerAction(event, 'save')}
				handleCancelClick={(event) => handleImportDrawerAction(event, 'cancel')}
			/>

			{modalProps.open && (
				<AlertDialog
					module='information'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
