import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const DefaultOkr: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='align-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('Test')}
						</Typography>
					</Box>
				</Box>
			</Box>
		</>
	);
};
