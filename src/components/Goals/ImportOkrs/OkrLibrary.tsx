import React from 'react';
import { Typography } from '@material-ui/core';

export const OkrLibrary: React.FC<any> = (props) => {
	const { t } = props;
	return <Typography>{t('okrLibraryLevel')}</Typography>;
};
