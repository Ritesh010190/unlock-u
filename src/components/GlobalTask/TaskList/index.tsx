import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';

import { useTranslation } from 'react-i18next';

export const TaskList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return <Fragment>Task List</Fragment>;
};
