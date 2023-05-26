import React, { Fragment, useState, useEffect } from 'react';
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
	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-task-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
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
			<Box className='pad-container global-task-page'>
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
