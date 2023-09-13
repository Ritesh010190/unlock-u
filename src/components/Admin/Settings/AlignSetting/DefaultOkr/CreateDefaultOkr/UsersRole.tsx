import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ListRole } from './ListRole';

export const UsersRole: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='drawer-blue-bg-full'>
				<ListRole {...props} />
			</Box>
		</>
	);
};
