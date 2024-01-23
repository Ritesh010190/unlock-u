import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { PipEmailSettings } from './PipEmailSettings';
import { PipRightsSettings } from './PipRightsSettings';
import { PipResolutionSettings } from './PipResolutionSettings';

export const AdminPerformanceImprovementPlan: React.FC<any> = (props: any) => {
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
			<PipEmailSettings {...props} t={t} />
			<PipRightsSettings {...props} t={t} />
			<PipResolutionSettings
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
