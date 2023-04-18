import React from 'react';
import { Box, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';

export const AlignSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Typography variant='h4' className='font-weight-normal'>
				{t('alignSettingsLabel')}
			</Typography>
			<Box className='align-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('alignSettingsLabel')}
						</Typography>
					</Box>
				</Box>
			</Box>
		</>
	);
};
