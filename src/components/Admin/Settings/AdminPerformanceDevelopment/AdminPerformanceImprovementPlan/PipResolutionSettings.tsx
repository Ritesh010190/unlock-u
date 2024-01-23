import React, { useEffect, useState } from 'react';
import { Box, Chip, FormControlLabel, List, ListItem, Switch, TextField, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { AddIconSvg, DeleteIcon, EditIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CancelIcon } from '../../../../../config/svg/Action';

export const PipResolutionSettings: React.FC<any> = (props: any) => {
	const {
		t,
		isCreateResolution,
		createNewResolution,
		cancelCreateResolution,
		isEditResolution,
		editResolution,
		cancelEditResolution,
	} = props;

	return (
		<Box className='performance-development-card full-rectangular-card pip-resolution-settings'>
			<Box className='pd-card-header'>
				<Box>
					<Typography variant='h4' className='font-weight-normal'>
						{t('pipResolutionSettingsLabel')}
					</Typography>
				</Box>
				<OKRButton
					className='btn-link add-resolution-btn'
					icon={<AddIconSvg />}
					text={t('addResolution')}
					title={t('addResolution')}
					handleClick={(e) => createNewResolution(e)}
				/>
			</Box>
			<Box className='resolution-listing-area'>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='resolution-col1'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('resolutionName')}</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='resolution-col2'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('typeLabel')}</span>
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
						<ListItem className={`resolution-col1 ${isEditResolution ? 'resolution-edit-col' : ''}`}>
							{isCreateResolution ? (
								<TextField className='resolution-text-field' placeholder={t('addResolution')} fullWidth />
							) : isEditResolution ? (
								<>
									<TextField className='resolution-text-field' placeholder={t('addResolution')} fullWidth />
									<Box className='edit-resolution-actions'>
										<OKRButton
											handleClick={(e) => cancelEditResolution(e)}
											className='resolution-cancel-btn'
											icon={<CancelIcon />}
										/>
										<OKRButton
											handleClick={(e) => cancelEditResolution(e)}
											className='resolution-save-btn'
											icon={<TickIcon />}
										/>
									</Box>
								</>
							) : (
								<>
									<Typography>Cleared</Typography>
									<Box className='resolution-listing-actions'>
										<OKRButton handleClick={(e) => editResolution(e)} icon={<EditIcon />} title={t('editLabel')} />
										<OKRButton icon={<DeleteIcon />} title={t('delete')} />
									</Box>
								</>
							)}
						</ListItem>
						<ListItem className='resolution-col2'>
							<Box className='perspective-cat-chip'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='resolution-col3'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='resolutionStatus' />} label={''} />
							</Box>
						</ListItem>
					</List>
					{isCreateResolution ? (
						<Box className='pd-setting-card-actions'>
							<Box className='pd-setting-card-actions-left'></Box>
							<Box className='pd-setting-card-actions-right'>
								<OKRButton handleClick={(e) => cancelCreateResolution(e)} className='btn-link' text={t('cancelBtn')} />
								<OKRButton handleClick={(e) => cancelCreateResolution(e)} className='btn-primary' text={t('addBtn')} />
							</Box>
						</Box>
					) : (
						<></>
					)}
				</Box>
				<Box className='resolution-listing-content'>
					<List component='ul'>
						<ListItem className={`resolution-col1 ${isEditResolution ? 'resolution-edit-col' : ''}`}>
							{isCreateResolution ? (
								<TextField className='resolution-text-field' placeholder={t('addResolution')} fullWidth />
							) : isEditResolution ? (
								<>
									<TextField className='resolution-text-field' placeholder={t('addResolution')} fullWidth />
									<Box className='edit-resolution-actions'>
										<OKRButton
											handleClick={(e) => cancelEditResolution(e)}
											className='resolution-cancel-btn'
											icon={<CancelIcon />}
										/>
										<OKRButton
											handleClick={(e) => cancelEditResolution(e)}
											className='resolution-save-btn'
											icon={<TickIcon />}
										/>
									</Box>
								</>
							) : (
								<>
									<Typography>Not Cleared</Typography>
									<Box className='resolution-listing-actions'>
										<OKRButton handleClick={(e) => editResolution(e)} icon={<EditIcon />} title={t('editLabel')} />
										<OKRButton icon={<DeleteIcon />} title={t('delete')} />
									</Box>
								</>
							)}
						</ListItem>
						<ListItem className='resolution-col2'>
							<Box className='perspective-cat-chip'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='resolution-col3'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='resolutionStatus' />} label={''} />
							</Box>
						</ListItem>
					</List>
					{isCreateResolution ? (
						<Box className='pd-setting-card-actions'>
							<Box className='pd-setting-card-actions-left'></Box>
							<Box className='pd-setting-card-actions-right'>
								<OKRButton handleClick={(e) => cancelEditResolution(e)} className='btn-link' text={t('cancelBtn')} />
								<OKRButton handleClick={(e) => cancelEditResolution(e)} className='btn-primary' text={t('addBtn')} />
							</Box>
						</Box>
					) : (
						<></>
					)}
				</Box>
			</Box>
			<Box className='pd-setting-card-actions'>
				<Box className='pd-setting-card-actions-left'></Box>
				<Box className='pd-setting-card-actions-right'>
					<OKRButton className='btn-link' text={t('cancelBtn')} />
					<OKRButton className='btn-primary' text={t('saveBtn')} />
				</Box>
			</Box>
		</Box>
	);
};
