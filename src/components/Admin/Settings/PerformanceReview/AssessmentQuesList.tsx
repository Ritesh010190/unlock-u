import React, { Fragment, useState } from 'react';
import { Box, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ErrorIcon } from '../../../../config/svg/formElementIcons';
import { AddIconSvg, DocumentIcon, TemplateIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';

export const AssessmentQuesList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='ques-row'>
				<TextField
					id='question-name'
					fullWidth
					className='helperText-bottom'
					label={
						<Fragment>
							<DocumentIcon />
							{t('questionLabel')} 1
							<OKRButton className={'delete-icon'} icon={<DeleteIcon />} id='delete-icon' />
						</Fragment>
					}
					placeholder={t('enterQuestion')}
					// error={}
					// value={}
					name='question-name'
					// helperText={
					// 	<Fragment>
					// 		<ErrorIcon />
					// 		sdfds
					// 	</Fragment>
					// }
					//onChange={}
					InputLabelProps={{
						shrink: true,
					}}
					InputProps={{ 'aria-label': t('enterQuestion'), disableUnderline: true }}
				/>
			</Box>
			<Box className='ques-row'>
				<TextField
					id='question-name2'
					fullWidth
					className='helperText-bottom'
					label={
						<Fragment>
							<DocumentIcon />
							{t('questionLabel')} 2
							<OKRButton className={'delete-icon'} icon={<DeleteIcon />} id='delete-icon' />
						</Fragment>
					}
					placeholder={t('enterQuestion')}
					// error={}
					// value={}
					name='question-name2'
					// helperText={
					// 	<Fragment>
					// 		<ErrorIcon />
					// 	</Fragment>
					// }
					//onChange={}
					InputLabelProps={{
						shrink: true,
					}}
					InputProps={{ 'aria-label': t('enterQuestion'), disableUnderline: true }}
				/>
			</Box>
			<Box className='add-user-field'>
				<OKRButton className='add-btn2' id={'add-ques-btn'} icon={<AddIconSvg />} color='primary' />
				<Typography variant='subtitle1'>
					<em>{t('addQuestion')}</em>
				</Typography>
			</Box>
		</>
	);
};
