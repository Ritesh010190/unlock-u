import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs } from '@material-ui/core';
import LinearLoader from '../../../../Common/Loader';

export const GoalSettingsPermissions: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	const [loader, setLoader] = useState<any>(false);

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}

			<Box className='additional-permissions-area'></Box>
		</>
	);
};
