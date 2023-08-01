import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	Collapse,
	FormControlLabel,
	FormLabel,
	Link,
	Switch,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { QuestionIcon, ScaleName, ScaleType } from '../../../../../config/svg/CommonSvgIcon';
import { ScaleTypeDropdown } from '../ScaleTypeDropdown';
import { OKRButton } from '../../../../Common/OKRButton';
import { AddIconSvg, DeleteIcon } from '../../../../../config/svg/CommonSvg';
import { ScaleNameDropdown } from './ScaleNameDropdown';

export const QuestionList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='assessment-question-row'>
			<Box className='question-info'>
				<Box className='col-1'>
					<TextField
						className='helperText-bottom'
						label={
							<>
								<QuestionIcon /> {t('Question 1')}
							</>
						}
						placeholder={t('questionPlaceholder')}
						//value={getUserFieldData(userDataFields.firstName)}
						name={t('questionPlaceholder')}
						//error={''}
						// helperText={
						// 	<>
						// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
						// 	</>
						// }
						// onChange={(e) => {

						// }}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{ 'aria-label': t('questionPlaceholder'), disableUnderline: true }}
					/>
				</Box>
				<Box className='col-2'>
					<Box className='helperText-bottom'>
						<FormLabel component='legend'>
							<ScaleType />
							{t('questionType')}
						</FormLabel>
						<ScaleTypeDropdown {...props} />
					</Box>
					<OKRButton icon={<DeleteIcon />} className='editIcon' />
				</Box>
			</Box>
			<Box className='scale-info'>
				<Box className='helperText-bottom'>
					<FormLabel component='legend'>
						<ScaleName />
						{t('scale')}
					</FormLabel>
					<ScaleNameDropdown />
				</Box>
				<OKRButton icon={<AddIconSvg />} className='btn-add-type1' text={t('addCustomScale')} />
			</Box>
		</Box>
	);
};
