import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { GenerateOkrHead } from './GenerateOkrHead';
import { GenerateOkrList } from './GenerateOkrList';
import noRecordFound from '../../../../images/ChatLoader.svg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';

export const GenerateOKRs: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<>
			<GenerateOkrHead {...props} />
			<Box className='generate-okr-list'>
				<GenerateOkrList {...props} /> 
				<Box className='generate-okr-loader'>
					<AnimatedIcon
						className=''
						width='300'
						type='image/svg+xml'
						alt={t('globalSearchNoRecord')}
						imagePath={noRecordFound}
					/>
				</Box>
			</Box>
		</>
	);
};
