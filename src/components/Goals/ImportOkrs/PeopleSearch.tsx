import React from 'react';
import { Typography } from '@material-ui/core';

export const PeopleSearch: React.FC<any> = (props) => {
	const { t } = props;
	return <Typography>{t('peopleSearchLevel')}</Typography>;
};
