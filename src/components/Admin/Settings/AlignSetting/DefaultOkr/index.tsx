import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { getAdminDefaultOkrList, setTotalEmployeeCount } from '../../../../../action/adminDefaultOkr';
import { DefaultOkrList } from './DefaultOkrList';

export const DefaultOkr: React.FC<any> = (props: any) => {
	const { selectedCycleDetails } = props;
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	
	return (
		<>
			<DefaultOkrList selectedCycleDetails={selectedCycleDetails}/>
		</>
	);
};
