import { Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { getQuarterStartEnd } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';

export const AlignmentListing: React.FC<any> = (props) => {
	const { alignResult, alignStatus, getAlignmentList, resetAlignment } = props;

	return <Fragment>{alignResult && alignResult.myGoalOkrResponses && <Typography></Typography>}</Fragment>;
};
