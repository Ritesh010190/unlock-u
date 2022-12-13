import React, { Fragment, useState } from 'react';
import { Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const AssessmentAddForm: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return <Box className='assessment-add-form'>Add Form</Box>;
};
