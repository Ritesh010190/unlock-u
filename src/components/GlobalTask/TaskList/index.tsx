import React from 'react';
import { Box, FormControlLabel, Switch } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import '../../../styles/pages/global-task/globalTask.scss';
import { TaskFilter } from './TaskFilter';
import { TaskGroupBy } from './TaskGroupBy';
import { TaskSorting } from './TaskSorting';
import { TaskSearch } from './TaskSearch';

export const TaskList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='task-list-area'>
			<Box className='task-list-head'>
				<Box className='task-list-head-left'>
					<TaskGroupBy />
					<Box className='is-complted-switch'>
						<FormControlLabel
							control={<Switch name='isCompletedFilter' />}
							label={`${t('completedLevel')} (15)`}
							labelPlacement='start'
						/>
					</Box>
				</Box>
				<Box className='task-list-head-right'>
					<TaskFilter {...props} t={t} />
					<TaskSorting />
					<TaskSearch />
				</Box>
			</Box>
		</Box>
	);
};
