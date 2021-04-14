import React, { Fragment, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';
import { Typography } from '@material-ui/core';
import RelaxedCard from './RelaxedCard';

import { getLocalStorageItem } from '../../services/StorageService';
import { getCurrentUserDetails, getQuarterStartEnd, getUserDetails } from '../../config/utils';
import { AlignmentHeader } from './AlignmentHeader';
import './style.scss';
import { AlignmentListing } from './AlignmentListing';

export const AlignmentMap: React.FC<any> = (props) => {
	const { alignResult, alignStatus, getAlignmentList, resetAlignment, updateStatus, getOkrStatusList } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();

	let userDetail = getUserDetails();
	const currentUser = getCurrentUserDetails();
	const history = useHistory();
	if (currentUser) {
		userDetail = currentUser;
	}

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		getOkrStatusList(`organisationId=${userDetail && userDetail.organisationId}`);
		if (cycleId !== 0) {
			getAlignmentData();
		} else {
			enqueueSnackbar(t('orgCycleInvalid'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
		return () => {
			resetAlignment();
			updateStatus();
		};
	}, [history.location]);

	const getAlignmentData = () => {
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&orgId=${
			userDetail && userDetail.organisationId
		}&year=${selectedYear}`;
		getAlignmentList(data);
	};

	return (
		<Fragment>
			<AlignmentHeader {...props} />
			<RelaxedCard />
		</Fragment>
	);
};
