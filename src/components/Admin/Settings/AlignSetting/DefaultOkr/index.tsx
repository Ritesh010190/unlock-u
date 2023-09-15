import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { getAdminDefaultOkrList, setTotalEmployeeCount } from '../../../../../action/adminDefaultOkr';
import { DefaultOkrList } from './DefaultOkrList';

export const DefaultOkr: React.FC<any> = (props: any) => {
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [listingData, setListingData] = useState<any>([]);

	useEffect(() => {
		getPerformanceReviewList({
			cycleId: 831,
			searchText: '',
			status: [],
			designationAssignId: [],
			jobLevelAssignId: [],
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const getPerformanceReviewList = async (requestPayload: any) => {
		const response: any = await dispatch(getAdminDefaultOkrList(requestPayload));
		if (response && response?.data && response?.data?.status === 200) {
			const { entity } = response?.data || {};
			const { defaultGoalObjectiveResponse, totalEmployeeCount } = entity || {};
			setListingData(
				defaultGoalObjectiveResponse && defaultGoalObjectiveResponse?.length ? defaultGoalObjectiveResponse : []
			);
			dispatch(setTotalEmployeeCount(totalEmployeeCount || 0));
		} else {
		}
	};

	return (
		<>
			<DefaultOkrList />
		</>
	);
};
