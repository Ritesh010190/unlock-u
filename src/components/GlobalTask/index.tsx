import React, { Fragment, useState } from 'react';
import { Box, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { CreateTask } from './CreateTask';
import { TaskFilter } from './TaskFilter';
import { TaskList } from './TaskList';
import Header from '../../containers/Header';
import { TaskHeaderTabs, TaskTabPanel } from './TaskHeaderTabs';

export const GlobalTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState(1);
	const handleTabChange = (event: any, newValue: any) => {
		setTabSelected(newValue);
	};
	return (
		<Fragment>
			<Box className='page-subheader page-subheader-notification' id='page-task-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('tasksLabel')}</Typography>
						</Box>
						<TaskHeaderTabs tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
					<Box className='page-subheader-right'>
						<Box className='page-subheader-right-inner'>
							<Header {...props} fromTab={true} isTask={true} />
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<TaskTabPanel value={tabSelected} index={1}>
					<CreateTask />
					<TaskFilter />
					<TaskList />
				</TaskTabPanel>
				<TaskTabPanel value={tabSelected} index={2}>
					<CreateTask />
					<TaskFilter />
					<TaskList />
				</TaskTabPanel>
			</Box>
		</Fragment>
	);
};
