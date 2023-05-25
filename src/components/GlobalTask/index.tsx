import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { CreateTask } from './CreateTask';
import { TaskFilter } from './TaskFilter';
import { TaskList } from './TaskList';

export const GlobalTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Fragment>
			Task
			<CreateTask />
			<TaskFilter />
			<TaskList />
		</Fragment>
	);
};
