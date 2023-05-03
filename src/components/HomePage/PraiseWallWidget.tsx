import React, { useEffect } from 'react';
import { Box, Checkbox, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';

export const PraiseWallWidget: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='dashboard-praise-wall-widget white-box'>
			<Box className='dashboard-widget-head'>
				<Typography variant='h6'>{t('praiseWallLevel')}</Typography>
				<OKRButton className='btn-link-type1 ' text={`${t('All posts')} `} />
			</Box>
			<Box className='praise-wall-widget-content'>
                 test
				 <Box className='test'>
test
				 </Box>
			</Box>
		</Box>
	);
};
