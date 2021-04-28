import React, { Fragment, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';

import { getLocalStorageItem } from '../../services/StorageService';
import { getCurrentUserDetails, getQuarterStartEnd, getUserDetails } from '../../config/utils';
import { AlignmentHeader } from './AlignmentHeader';
import './style.scss';
import { AlignmentListing } from './AlignmentListing';

export const AlignmentMap: React.FC<any> = (props) => {
	const { getPeopleMapList, getAlignmentList, resetAlignment, updateStatus, getOkrStatusList } = props;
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
			getAlignmentData();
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

	const fetchOkr = () => {
		if (!currentUser && userDetail && userDetail.employeeId && cycleId !== 0) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getDashboardDetail(data);
		}
	};

	const getAlignmentData = () => {
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		getAlignmentList(data);
	};

	const getPeopleData = () => {
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		getPeopleMapList(data);
	};

	return (
		<Fragment>
			<AlignmentHeader
				{...props}
				getPeopleData={getPeopleData}
				getAlignmentData={getAlignmentData}
				t={t}
				fetchOkr={fetchOkr}
			/>
		</Fragment>
	);
};
