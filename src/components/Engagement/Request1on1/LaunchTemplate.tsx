import React, { Fragment, useState } from 'react';
import { Avatar, Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../styles/pages/engagement/one-on-one.scss';
import { ErrorIcon, TitleIcon } from '../../../config/svg/formElementIcons';
import { DocumentIcon } from '../../../config/svg/CommonSvgIcon';
import CkEditor from '../../Common/CkEditor/CkEditor';

export const LaunchTemplate = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='launch-template'>
			<Box className='launch-template-row'>
				<TextField
					id='meeting-title'
					fullWidth
					className='helperText-bottom'
					label={
						<Fragment>
							<TitleIcon /> {t('titleLabel')}
						</Fragment>
					}
					placeholder={t('titleLabel')}
					required
					//error={}
					//value={}
					name='roleName'
					helperText={
						<Fragment>
							<ErrorIcon />
							error name
						</Fragment>
					}
					InputLabelProps={{
						shrink: true,
					}}
					InputProps={{ 'aria-label': t('titleLabel'), disableUnderline: true }}
				/>
			</Box>
			<Box className='launch-template-row'>
				<FormLabel>
					<DocumentIcon /> {t('agendaLabel')}
				</FormLabel>
				<CkEditor
					{...props}
					className={'inactive' || ''}
					//value={formData?.onetoOneRemark || ''}
					skipBlankCheck={true}
					handleEditorChange={(value: string) => {
						// setIsFormEdited(true);
						// handleAgendaChange(value);
					}}
					editorId={`requestOneOnOneAgenda`}
					//removedPlugins={roleRemovePlugin}
					placeHolderText={t('agendaLabel')}
				/>
			</Box>
			<Box className='launch-template-row'>
				<Box className='user-head'>
					<Box className='user-col'>
						<Box className='user-info v-center'>
							<Box className='user-img'>
								<Avatar className='avatar-default'>SG</Avatar>
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>{'Esther Howard'}</Typography>
							</Box>
							<Typography className='owner-chip'>{t('mySelfTab')}</Typography>
							<Typography variant='h6'>Last updated: Dec 16, 2022</Typography>
						</Box>
					</Box>
					<Box className='user-col'>
						<Box className='user-info v-center'>
							<Box className='user-img'>
								<Avatar className='avatar-default'>SG</Avatar>
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>{'Esther Howard'}</Typography>
							</Box>

							<Typography variant='h6'>Last updated: Dec 16, 2022</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='user-content white-box'>
					<Box className='user-col'>
						<Box className='user-content-row'>
							<Typography variant='h4'>{t('notesLabel')}</Typography>
							<CkEditor
								{...props}
								className={'inactive' || ''}
								//value={formData?.onetoOneRemark || ''}
								skipBlankCheck={true}
								handleEditorChange={(value: string) => {
									// setIsFormEdited(true);
									// handleAgendaChange(value);
								}}
								editorId={`requestOneOnOneAgenda`}
								//removedPlugins={roleRemovePlugin}
								placeHolderText={t('writeNotes')}
							/>
						</Box>
						<Box className='user-content-row'>
							<Typography variant='h4'>{t('privateNotes')}</Typography>
							<CkEditor
								{...props}
								className={'inactive' || ''}
								//value={formData?.onetoOneRemark || ''}
								skipBlankCheck={true}
								handleEditorChange={(value: string) => {
									// setIsFormEdited(true);
									// handleAgendaChange(value);
								}}
								editorId={`requestOneOnOneAgenda`}
								//removedPlugins={roleRemovePlugin}
								placeHolderText={t('writeNotes')}
							/>
						</Box>
					</Box>
					<Box className='user-col'>
						<Box className='no-record-meeting'>
							<Typography variant='h2'>{t('noNotesMainHead')}</Typography>
							<Typography>{t('noNotesDes')}</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
