import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { InformationIcon } from '../svg/CommonSvgIcon';

export const InformationMessage: React.FC<any> = (props) => {
	const { messageText } = props;
	const { t } = useTranslation();

	return (
		<Box className='information-message'>
			<Typography variant='h6'>
				<InformationIcon />
				{t(messageText)}
			</Typography>
		</Box>
	);
};
