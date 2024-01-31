import React, { useEffect, useState } from 'react';
import { Box, Chip, FormControlLabel, List, ListItem, Switch, TextField, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { AddIconSvg, DeleteIcon, EditIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CancelIcon } from '../../../../../config/svg/Action';
import { useTranslation } from 'react-i18next';

export const FeedbackCategorySettings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='feedback-category-area'>
			<Box className='okr-list-panel-head'>
				<List component='ul'>
					<ListItem className='feedback-category-col1'>
						<Typography variant='body2' className='sort-title'>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Category Name')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='feedback-category-col2'>
						<Typography variant='body2' className='sort-title'>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('createdBy')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='feedback-category-col3'>
						<Typography variant='body2' className='sort-title'>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('statusLabel')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='feedback-category-col4'>
						<Typography variant='body2' className='sort-title'>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Timeframe')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='feedback-category-col5'>
						<Typography variant='body2' className='sort-title'>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Timeframe Type')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='feedback-category-col6'>
						<Typography variant='body2' className='sort-title'>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Duration')}</span>
							</span>
						</Typography>
					</ListItem>
					<ListItem className='feedback-category-col7'>
						<Typography variant='body2' className='sort-title'>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('Notification Duration')}</span>
							</span>
						</Typography>
					</ListItem>
				</List>
			</Box>
			<Box className='feedback-category-listing-content'>
				<List component='ul'>
					<ListItem className='feedback-category-col1'>
						<Typography>Positive</Typography>
						<Box className='feedback-category-listing-actions'>
							<OKRButton icon={<EditIcon />} title={t('editLabel')} />
							<OKRButton icon={<DeleteIcon />} title={t('delete')} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col2'>
						<Box className='feedback-category-chip'>
							<Chip label={t('defaultLabel')} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col3'>
						<Box className='status-switch'>
							<FormControlLabel control={<Switch name='feedbackTypeStatus' />} label={''} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col4'>
						<Typography>Non-mandatory</Typography>
					</ListItem>
					<ListItem className='feedback-category-col5'>
						<Typography>Manual</Typography>
					</ListItem>
					<ListItem className='feedback-category-col6'>
						<Typography>NA</Typography>
					</ListItem>
					<ListItem className='feedback-category-col7'>
						<Typography>Not Required</Typography>
					</ListItem>
				</List>
			</Box>
			<Box className='feedback-category-listing-content'>
				<List component='ul'>
					<ListItem className='feedback-category-col1'>
						<Typography>Growth</Typography>
						<Box className='feedback-category-listing-actions'>
							<OKRButton icon={<EditIcon />} title={t('editLabel')} />
							<OKRButton icon={<DeleteIcon />} title={t('delete')} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col2'>
						<Box className='feedback-category-chip'>
							<Chip label={t('defaultLabel')} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col3'>
						<Box className='status-switch'>
							<FormControlLabel control={<Switch name='feedbackTypeStatus' />} label={''} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col4'>
						<Typography>Mandatory</Typography>
					</ListItem>
					<ListItem className='feedback-category-col5'>
						<Typography>Select duration</Typography>
					</ListItem>
					<ListItem className='feedback-category-col6'>
						<Typography>30 days</Typography>
					</ListItem>
					<ListItem className='feedback-category-col7'>
						<Typography>7 days</Typography>
					</ListItem>
				</List>
			</Box>
			<Box className='feedback-category-listing-content'>
				<List component='ul'>
					<ListItem className='feedback-category-col1'>
						<Typography>Improvement</Typography>
						<Box className='feedback-category-listing-actions'>
							<OKRButton icon={<EditIcon />} title={t('editLabel')} />
							<OKRButton icon={<DeleteIcon />} title={t('delete')} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col2'>
						<Box className='feedback-category-chip'>
							<Chip label={t('Added by admin')} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col3'>
						<Box className='status-switch'>
							<FormControlLabel control={<Switch name='feedbackTypeStatus' />} label={''} />
						</Box>
					</ListItem>
					<ListItem className='feedback-category-col4'>
						<Typography>Not Required</Typography>
					</ListItem>
					<ListItem className='feedback-category-col5'>
						<Typography>NA</Typography>
					</ListItem>
					<ListItem className='feedback-category-col6'>
						<Typography>NA</Typography>
					</ListItem>
					<ListItem className='feedback-category-col7'>
						<Typography>NA</Typography>
					</ListItem>
				</List>
			</Box>
		</Box>
	);
};
