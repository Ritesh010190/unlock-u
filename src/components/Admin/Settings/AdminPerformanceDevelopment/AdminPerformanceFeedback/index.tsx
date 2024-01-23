import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { FeedbackRightsSettings } from './FeedbackRightsSettings';
import { FeedbackResolutionSettings } from './FeedbackResolutionSettings';

export const AdminPerformanceFeedback: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [isCreateResolution, setIsCreateResolution] = useState<boolean>(false);
	const [isEditResolution, setIsEditResolution] = useState<boolean>(false);
	const createNewResolution = (e: any) => {
		setIsCreateResolution(true);
	};
	const cancelCreateResolution = (e: any) => {
		e.preventDefault();
		setIsCreateResolution(false);
	};
	const editResolution = (e: any) => {
		setIsEditResolution(true);
	};
	const cancelEditResolution = (e: any) => {
		e.preventDefault();

		setIsEditResolution(false);
	};
	return (
		<Box className='performance-development-settings'>
			<FeedbackRightsSettings {...props} t={t} />
			<FeedbackResolutionSettings
				{...props}
				t={t}
				isCreateResolution={isCreateResolution}
				createNewResolution={createNewResolution}
				cancelCreateResolution={cancelCreateResolution}
				isEditResolution={isEditResolution}
				editResolution={editResolution}
				cancelEditResolution={cancelEditResolution}
			/>
		</Box>
	);
};
