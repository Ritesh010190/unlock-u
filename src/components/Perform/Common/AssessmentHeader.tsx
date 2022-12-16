import { Box, Button, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const AssessmentHeader = (props: any) => {
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	//let userDetail = getUserDetails();
	//const { t } = useTranslation();
	useEffect(() => {
	
	}, []);

	
	return (
		<>
			<h2>Boxes</h2>
			<Box>
				<Typography></Typography>
				<Typography></Typography>
				<Typography></Typography>
				
				
			</Box>
		
		</>
	);
};
