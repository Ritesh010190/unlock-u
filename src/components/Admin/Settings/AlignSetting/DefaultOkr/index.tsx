import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { getAdminDefaultOkrList, setTotalEmployeeCount } from '../../../../../action/adminDefaultOkr';
import { DefaultOkrList } from './DefaultOkrList';
import CloneDefaultOkrDialog from './CloneDefaultOkrDialog';

export const DefaultOkr: React.FC<any> = (props: any) => {
	const { selectedCycleDetails } = props;
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const [openCloneDialog, setOpenCloneDialog] = useState<any>({
		open: false,
	});
	const handleCloneOkr = () => {
		setOpenCloneDialog({
			...openCloneDialog,
			open: !openCloneDialog.open,
		});
	};
	const handleCloneSubmit = async (e: React.ChangeEvent<HTMLInputElement>, cloneObj: any) => {};
	return (
		<>
			<DefaultOkrList selectedCycleDetails={selectedCycleDetails} handleCloneOkr={handleCloneOkr} />
			<CloneDefaultOkrDialog
				modalOpen={openCloneDialog}
				handleCloseModal={handleCloneOkr}
				handleCloneSubmit={handleCloneSubmit}
			/>
		</>
	);
};
