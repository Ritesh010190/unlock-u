import React from 'react';
import { Box, FormControlLabel, Switch } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import '../../../styles/pages/global-task/globalTask.scss';
import { TaskFilter } from './TaskFilter';
import { TaskGroupBy } from './TaskGroupBy';
import { TaskSorting } from './TaskSorting';
import { TaskSearch } from './TaskSearch';
import { TaskListDetails } from './TaskList';

export const TaskList: React.FC<any> = (props: any) => {
	const {
		allTaskList,
		completedTaskCount,
		toDoTaskCount,
		handleFilterCompletedOnly,
		filterDetails,
		handleGroupByFilterClick,
		handleSortingFilterClick,
	} = props;
	const { t } = useTranslation();

	console.log('allTaskList ===>', allTaskList, completedTaskCount, toDoTaskCount, filterDetails);

	return (
		<Box className='task-list-area'>
			<Box className='task-list-head'>
				<Box className='task-list-head-left'>
					<TaskGroupBy filterDetails={filterDetails} handleGroupByFilterClick={handleGroupByFilterClick} />
					<Box className='is-complted-switch'>
						<FormControlLabel
							control={
								<Switch
									name='isCompleted'
									checked={Boolean(filterDetails?.isCompleted)}
									onChange={handleFilterCompletedOnly}
								/>
							}
							label={`${t('completedLevel')} (${completedTaskCount})`}
							labelPlacement='start'
						/>
					</Box>
				</Box>
				<Box className='task-list-head-right'>
					<TaskFilter {...props} t={t} />
					<TaskSorting filterDetails={filterDetails} handleSortingFilterClick={handleSortingFilterClick} />
					<TaskSearch />
				</Box>
			</Box>
			<TaskListDetails />
		</Box>
	);
};
