import React, { Fragment, useState } from 'react';
import { Box, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ErrorIcon } from '../../../../config/svg/formElementIcons';
import { AddIconSvg, TemplateIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';

export const AssessmentAddForm: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='assessment-add-form'>
			<Box className='drawer-input-field'>
				<TextField
					id='form-name'
					fullWidth
					className='helperText-bottom'
					label={
						<Fragment>
							<TemplateIcon />
							{t('formName')}
						</Fragment>
					}
					placeholder={t('formNamePlaceHolder')}
					// error={}
					// value={}
					name='form-name'
					// helperText={
					// 	<Fragment>
					// 		<ErrorIcon />
					// 	</Fragment>
					// }
					//onChange={}
					InputLabelProps={{
						shrink: true,
					}}
					InputProps={{ 'aria-label': t('formNamePlaceHolder'), disableUnderline: true }}
				/>
			</Box>
			<Box className='drawer-blue-bg-full'>
				<Box className='drawer-form-fields-group'>
					<Box className='drawer-input-field '>
						<Typography variant='h5'>{t('performEvalueQes')}</Typography>
						<Box className='ques-row'>
							<TextField
								id='question-name'
								fullWidth
								className='helperText-bottom'
								label={
									<Fragment>
										<TemplateIcon />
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
								id='question-name'
								fullWidth
								className='helperText-bottom'
								label={
									<Fragment>
										<TemplateIcon />
										{t('questionLabel')} 2
									</Fragment>
								}
								placeholder={t('enterQuestion')}
								// error={}
								// value={}
								name='question-name'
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
					</Box>
				</Box>
				<Box className='drawer-form-fields-group'>
					<Box className='drawer-input-field '>
						<Typography variant='h5'>{t('performFeedbackQes')}</Typography>
						<Typography className='short-des-text'>{t('quesCommentBox')}</Typography>
						<Box className='ques-row'>
							<TextField
								id='question-name'
								fullWidth
								className='helperText-bottom'
								label={
									<Fragment>
										<TemplateIcon />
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
								id='question-name'
								fullWidth
								className='helperText-bottom'
								label={
									<Fragment>
										<TemplateIcon />
										{t('questionLabel')} 2
									</Fragment>
								}
								placeholder={t('enterQuestion')}
								// error={}
								// value={}
								name='question-name'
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
					</Box>
				</Box>
			</Box>
			<Box className='drawer-input-field '>
				<Typography className='short-des-text'>{t('addFormNote')}</Typography>
			</Box>
		</Box>
	);
};
