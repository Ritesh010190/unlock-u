import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import '../../../../styles/pages/admin/settings/strategicObjective.scss';
import { MissionVision } from './MissionVision';
import LinearLoader from '../../../Common/Loader';

export const StrategicObjectiveSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [loader, setLoader] = useState<boolean>(false);

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Typography variant='h4' className='font-weight-normal'>
				{t('strategicObjectiveSetting')}
			</Typography>
			<MissionVision loader={loader} setLoader={setLoader} />
		</>
	);
};
