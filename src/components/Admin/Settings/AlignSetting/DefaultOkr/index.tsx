import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { getAdminDefaultOkrList, setTotalEmployeeCount } from '../../../../../action/adminDefaultOkr';
import { DefaultOkrList } from './DefaultOkrList';
import CloneDefaultOkrDialog from './CloneDefaultOkrDialog';

export const DefaultOkr: React.FC<any> = (props: any) => {
	// const { selectedCycleDetails, setShowLoader } = props;
	// const { enqueueSnackbar } = useSnackbar();
	// const { t } = useTranslation();
	const [openCloneDialog, setOpenCloneDialog] = useState<any>({
		open: false,
		openId: 0
	});
	const handleCloneOkr = (e: any, defaultGoalObjectiveId: number) => {
		setOpenCloneDialog({
			...openCloneDialog,
			open: !openCloneDialog.open,
			openId: defaultGoalObjectiveId
		});
	};
	const handleCloneSubmit = async (e: React.ChangeEvent<HTMLInputElement>, cloneObj: any) => {};
	return (
		<>
			<DefaultOkrList
				{...props}
				// selectedCycleDetails={selectedCycleDetails}
				handleCloneOkr={handleCloneOkr}
				// setShowLoader={setShowLoader}
			/>
			<CloneDefaultOkrDialog
				modalOpen={openCloneDialog}
				handleCloseModal={handleCloneOkr}
				handleCloneSubmit={handleCloneSubmit}
			/>
		</>
	);
};
