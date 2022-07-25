import React from 'react';
import { Box, FormControlLabel, FormLabel, List, ListItem, Radio, RadioGroup, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from './OKRButton';
import { HappyEmoji, NuetralEmoji,SadEmoji } from '../../config/svg/CommonSvg';

export const KrConfidencePopper: React.FC<any> = (props) => {
	const { viewOnly } = props;
	const { t } = useTranslation();
	return (
		<Box className='confidence-popper'>
			button
		</Box>
	);
};
