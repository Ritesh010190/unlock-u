import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { FeedbackRightsSettings } from './FeedbackRightsSettings';
import { FeedbackResolutionSettings } from './FeedbackResolutionSettings';
import { FeedbackTypesSettings } from './FeedbackTypesSettings';

export const AdminPerformanceFeedback: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [isCreateResolution, setIsCreateResolution] = useState<boolean>(false);
	const [isEditResolution, setIsEditResolution] = useState<boolean>(false);
	const [isCreateFeedbackType, setIsCreateFeedbackType] = useState<boolean>(false);
	const [isEditFeedbackType, setIsEditFeedbackType] = useState<boolean>(false);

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
	const createFeedbackType = (e: any) => {
		setIsCreateFeedbackType(true);
	};
	const cancelCreateFeedbackType = (e: any) => {
		e.preventDefault();
		setIsCreateFeedbackType(false);
	};
	const editFeedbackType = (e: any) => {
		setIsEditFeedbackType(true);
	};
	const cancelEditFeedbackType = (e: any) => {
		e.preventDefault();
		setIsEditFeedbackType(false);
	};
	return (
		<Box className='performance-development-settings'>
			<FeedbackTypesSettings
				{...props}
				t={t}
				isCreateFeedbackType={isCreateFeedbackType}
				createFeedbackType={createFeedbackType}
				cancelCreateFeedbackType={cancelCreateFeedbackType}
				isEditFeedbackType={isEditFeedbackType}
				editFeedbackType={editFeedbackType}
				cancelEditFeedbackType={cancelEditFeedbackType}
			/>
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
