import React, { useEffect } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { goalFormList } from '../../../../../../action/adminSettings';
import { useSnackbar } from 'notistack';

export const GoalsFormsList: React.FC<any> = (props: any) => {
	const { setLoader } = props;
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	useEffect(() => {
		getGoalFormListDetails({
			finder: '',
			pageIndex: 1,
			sortingText: '',
			order: 'asc',
			pageSize: 5,
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const getGoalFormListDetails = async (requestPayload: any) => {
		//setLoader(true);
		const response: any = await dispatch(goalFormList(requestPayload));
		if (response) {
		}
		//setLoader(false);
	};
	return <Box className='assessment-forms-listing'></Box>;
};
