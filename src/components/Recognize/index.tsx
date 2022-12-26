import React, { useState, useEffect } from 'react';
import moment from 'moment';
// import Feedback from './Feedback';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { Enums } from '../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import { getUserDetails } from '../../config/utils';

export const Recognize = (props: any) => {
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { checkInData } = useSelector((state: any) => state.okrReducer);
	const { t } = useTranslation();
	const dispatch = useDispatch();


	return (
		<>
			<Box className='page-subheader' id=''>
				recognize
			</Box>
		</>
	);
};
