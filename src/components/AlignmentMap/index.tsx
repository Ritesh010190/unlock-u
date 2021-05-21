import React, { Fragment, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';

import { getLocalStorageItem } from '../../services/StorageService';
import { getCurrentUserDetails, getQuarterStartEnd, getUserDetails } from '../../config/utils';
import { AlignmentHeader } from './AlignmentHeader';
import './style.scss';

export const AlignmentMap: React.FC<any> = (props) => {
	const { getAlignmentList, resetAlignment, updateStatus, getOkrStatusList, alignmentFilterData } = props;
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
		props.getOkrMasterData();
		getOkrStatusList(`organisationId=${userDetail && userDetail.organisationId}`);
		if (cycleId !== 0) {
			// getAlignmentData();
			fetchOkr();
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

	useEffect(() => {
		getAlignmentData();
	}, [alignmentFilterData]);

	const fetchOkr = () => {
		if (!currentUser && userDetail && userDetail.employeeId && cycleId !== 0) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getDashboardDetail(data);
		}
	};

	const getAlignmentData = () => {
		if (cycleId !== 0) {
			let filters = alignmentFilterData.length
				? alignmentFilterData
						.filter((item: any) => item.isChecked)
						.map((item: any) => `searchTexts=${item.code}`)
						.join('&')
				: '';
			filters = filters ? `&${filters}` : '';
			const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}${filters}`;
			getAlignmentList(data);
		}
	};

	return (
		<Fragment>
			<AlignmentHeader {...props} getAlignmentData={getAlignmentData} t={t} fetchOkr={fetchOkr} />
		</Fragment>
	);
};
