import React, { useEffect, useState } from 'react';
import { Box, Chip, FormControlLabel, List, ListItem, Switch, TextField, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { AddIconSvg, DeleteIcon, EditIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CancelIcon } from '../../../../../config/svg/Action';

export const FeedbackTypesSettings: React.FC<any> = (props: any) => {
	const {
		t,
		isCreateFeedbackType,
		createFeedbackType,
		cancelCreateFeedbackType,
		isEditFeedbackType,
		editFeedbackType,
		cancelEditFeedbackType,
	} = props;

	return (
		<Box className='performance-development-card full-rectangular-card pip-resolution-settings'>
			<Box className='pd-card-header'>
				<Box>
					<Typography variant='h4' className='font-weight-normal'>
						{t('typeAndTheirMappings')}
					</Typography>
				</Box>
				<OKRButton
					className='btn-link add-resolution-btn'
					icon={<AddIconSvg />}
					text={t('addFeedbackType')}
					title={t('addFeedbackType')}
					handleClick={(e) => createFeedbackType(e)}
				/>
			</Box>
			<Box className='resolution-listing-area'>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='resolution-col1'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('feedbackTypeName')}</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='resolution-col2'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('createdBy')}</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='resolution-col3'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('statusLabel')}</span>
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>
				<Box className='resolution-listing-content'>
					<List component='ul'>
						<ListItem className={`resolution-col1 ${isEditFeedbackType ? 'resolution-edit-col' : ''}`}>
							{isCreateFeedbackType ? (
								<TextField className='resolution-text-field' placeholder={t('addFeedbackType')} fullWidth />
							) : isEditFeedbackType ? (
								<>
									<TextField className='resolution-text-field' placeholder={t('addFeedbackType')} fullWidth />
									<Box className='edit-resolution-actions'>
										<OKRButton
											handleClick={(e) => cancelEditFeedbackType(e)}
											className='resolution-cancel-btn'
											icon={<CancelIcon />}
										/>
										<OKRButton
											handleClick={(e) => cancelEditFeedbackType(e)}
											className='resolution-save-btn'
											icon={<TickIcon />}
										/>
									</Box>
								</>
							) : (
								<>
									<Typography>Regular Feedback</Typography>
									<Box className='resolution-listing-actions'>
										<OKRButton handleClick={(e) => editFeedbackType(e)} icon={<EditIcon />} title={t('editLabel')} />
										<OKRButton icon={<DeleteIcon />} title={t('delete')} />
									</Box>
								</>
							)}
						</ListItem>
						<ListItem className='resolution-col2'>
							<Box className='resolution-cat-chip'>
								<Chip label={t('defaultLabel')} />
							</Box>
						</ListItem>
						<ListItem className='resolution-col3'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='feedbackTypeStatus' />} label={''} />
							</Box>
						</ListItem>
					</List>
					{isCreateFeedbackType ? (
						<Box className='pd-setting-card-actions'>
							<Box className='pd-setting-card-actions-left'></Box>
							<Box className='pd-setting-card-actions-right'>
								<OKRButton
									handleClick={(e) => cancelCreateFeedbackType(e)}
									className='btn-link'
									text={t('cancelBtn')}
								/>
								<OKRButton
									handleClick={(e) => cancelCreateFeedbackType(e)}
									className='btn-primary'
									text={t('addBtn')}
								/>
							</Box>
						</Box>
					) : (
						<></>
					)}
				</Box>
				<Box className='resolution-listing-content'>
					<List component='ul'>
						<ListItem className={`resolution-col1 ${isEditFeedbackType ? 'resolution-edit-col' : ''}`}>
							{isCreateFeedbackType ? (
								<TextField className='resolution-text-field' placeholder={t('addFeedbackType')} fullWidth />
							) : isEditFeedbackType ? (
								<>
									<TextField className='resolution-text-field' placeholder={t('addFeedbackType')} fullWidth />
									<Box className='edit-resolution-actions'>
										<OKRButton
											handleClick={(e) => cancelEditFeedbackType(e)}
											className='resolution-cancel-btn'
											icon={<CancelIcon />}
										/>
										<OKRButton
											handleClick={(e) => cancelEditFeedbackType(e)}
											className='resolution-save-btn'
											icon={<TickIcon />}
										/>
									</Box>
								</>
							) : (
								<>
									<Typography>Constructive Feedback</Typography>
									<Box className='resolution-listing-actions'>
										<OKRButton handleClick={(e) => editFeedbackType(e)} icon={<EditIcon />} title={t('editLabel')} />
										<OKRButton icon={<DeleteIcon />} title={t('delete')} />
									</Box>
								</>
							)}
						</ListItem>
						<ListItem className='resolution-col2'>
							<Box className='resolution-cat-chip'>
								<Chip label={t('defaultLabel')} />
							</Box>
						</ListItem>
						<ListItem className='resolution-col3'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='feedbackTypeStatus' />} label={''} />
							</Box>
						</ListItem>
					</List>
				</Box>
			</Box>
		</Box>
	);
};
