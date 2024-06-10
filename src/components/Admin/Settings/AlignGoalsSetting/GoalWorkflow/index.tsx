import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, FormControlLabel, Switch, Tab, Tabs } from '@material-ui/core';

export const GoalWorkflow: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='goal-workflow-settings-area'>
			<Box className='full-rectangular-card'>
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
					<Box className=''></Box>
				</Box>
			</Box>
		</Box>
	);
};
