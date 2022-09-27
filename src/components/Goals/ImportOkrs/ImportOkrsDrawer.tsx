import React, { useState, useEffect } from 'react';
import { Box } from '@material-ui/core';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { ImportOKR } from '.';
import AlertDialog from '../../Common/Dialog';

export const ImportOkrsDrawer: React.FC<any> = (props) => {
	const { t, openImportDrawer, loader, handleImportDrawerClose } = props;
	const [okrKrSelectionData, setOkrKrSelectionData] = useState<any>({});
	const [tabSelected, setTabSelected] = React.useState<Number>(2);
	const [modalProps, setModalProps] = useState({
		open: false,
		data: null,
		message: '',
		type: '',
		openType: '',
		tabToOpen: '',
	});
	const [titleValue, setTitleValue] = useState<any>({ krCount: 0, OkrCount: 0 });
	const handleImportDrawerAction = (event: any, type: string) => {
		if (tabSelected === 2 && Object.keys(okrKrSelectionData).length > 0) {
			if (type === 'cancel') {
				setModalProps({
					...modalProps,
					open: true,
					message: t('unSavedAlert'),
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
			if (modalProps.openType !== 'tab') {
				handleImportDrawerClose({}, 'cancel');
			}
			setTabSelected(parseInt(modalProps.tabToOpen));
		}
		setModalProps({
			...modalProps,
			open: false,
			openType: '',
		});
	};

	useEffect(() => {
		const okrData = Object.keys(okrKrSelectionData);
		if (okrData && okrData.length > 0) {
			let krCount = 0;

			okrData.map((item: any) => {
				krCount = krCount + Object.keys(okrKrSelectionData[item]?.krList).length;
			});

			setTitleValue({ krCount, okrCount: okrData.length });
		} else {
			setTitleValue({ krCount: 0, okrCount: 0 });
		}
	}, [okrKrSelectionData]);

	return (
		<>
			<OKRDrawer
				open={openImportDrawer}
				loader={loader}
				transitionDuration={{ enter: 500, exit: 1000 }}
				drawerClassName={'main-drawer-panel main-drawer-titlepanel '}
				headerTitle={
					<>
						{t('importObjLevel')}
						{(titleValue.okrCount > 0 || titleValue.krCount > 0) && (
							<span className='import-okr-count'>{`(Selected ${titleValue.okrCount} Objectives and ${titleValue.krCount} Key Results)`}</span>
						)}
					</>
				}
				children={
					<Box className='drawer-inner-content'>
						<Box className='drawer-content-panel'>
							<ImportOKR
								{...props}
								okrKrSelectionData={okrKrSelectionData}
								setOkrKrSelectionData={setOkrKrSelectionData}
								tabSelected={tabSelected}
								setTabSelected={setTabSelected}
								setModalProps={setModalProps}
								modalProps={modalProps}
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
					module='changePassword'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
