import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, FormControlLabel, FormLabel, Switch, Tab, Tabs } from '@material-ui/core';
import { ScaleType } from '../../../../../config/svg/CommonSvgIcon';

export const GoalWorkflow: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='goal-workflow-settings-area'>
			<Box className='full-rectangular-card'>
				<Box className='goal-workflow-type'>
					<FormLabel component='legend'>{t('selectCycle')}</FormLabel>
				</Box>
				<Box className='goal-workflow-switch'>
					<FormControlLabel
						control={
							<Switch
								id='isChangeWorkflow'
								name='isChangeWorkflow'
								checked={true}
								inputProps={{ 'aria-label': 'controlled' }}
							/>
						}
						label={t('allEmployees')}
						labelPlacement='end'
					/>
				</Box>
			</Box>
		</Box>
	);
};
