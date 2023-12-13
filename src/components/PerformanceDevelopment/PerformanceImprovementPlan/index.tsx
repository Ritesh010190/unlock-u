import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { UploadDocuments } from '../Common/UploadDocuments';

export const PerformanceImprovementPlan = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			Performance Improvement Plan <UploadDocuments {...props} />{' '}
		</>
	);
};
