import React from 'react';
import { useTranslation } from 'react-i18next';
import { Typography } from '@material-ui/core';
import '../../../../styles/pages/admin/settings/strategicObjective.scss';
import { MissionVision } from './MissionVision';

export const StrategicObjectiveSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Typography variant='h4' className='font-weight-normal'>
				{t('strategicObjectiveSetting')}
			</Typography>
			<MissionVision />
		</>
	);
};
