import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { getAdminDefaultOkrList } from '../../../../../action/adminDefaultOkr';

export const DefaultOkr: React.FC<any> = (props: any) => {
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [listingData, setListingData] = useState<any>([]);


	useEffect(() => {
		getPerformanceReviewList({
			cycleId: 831,
			searchText: "",
			status: [
			],
			designationAssignId: [
				
			  ],
			  jobLevelAssignId: [
				
			  ]
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const getPerformanceReviewList = async (requestPayload: any) => {

		const response: any = await dispatch(getAdminDefaultOkrList(requestPayload));
		if (response.data.status === 200) {
			setListingData(response.data.entity.defaultGoalObjectiveResponse)
		} else {

		}
	};
	

	return (
		<>
			<Box className='align-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('Test')}
						</Typography>
					</Box>
				</Box>
			</Box>
		</>
	);
};
