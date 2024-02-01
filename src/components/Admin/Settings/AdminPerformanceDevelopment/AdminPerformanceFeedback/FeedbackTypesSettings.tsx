import React, { useEffect, useState } from 'react';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Box,
	Chip,
	FormControlLabel,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Switch,
	TextField,
	Typography,
} from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { AddIconSvg, DeleteIcon, EditIcon, RightArrowIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CancelIcon } from '../../../../../config/svg/Action';
import { FeedbackCategorySettings } from './FeedbackCategorySettings';
import { PopperMenu } from '../../../CommonComponent/PopperMenu';
import { CreateFeedbackcategory } from './CreateFeedbackCategory';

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
	const [expanded, setExpanded] = useState<any>([1]);
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);

	const [openAddFeedbackCategoryDrawer, setOpenAddFeedbackCategoryDrawer] = useState<boolean>(false);

	const handleFeedbackMenuClose = () => {
		setAnchorEl(null);
	};

	const handleChange = (panel: any) => (event: any, isExpanded: any) => {
		setExpanded(isExpanded ? panel : false);
	};
	const handleFeedbackCategoryDrawerOpen = (e: any) => {
		setOpenAddFeedbackCategoryDrawer(!openAddFeedbackCategoryDrawer);
	};
	const handleFeedbackCategoryDrawerClose = (event: any) => {
		setOpenAddFeedbackCategoryDrawer(false);
	};
	return (
		<>
			<Box className='performance-development-card full-rectangular-card feedback-type-settings'>
				<Box className='pd-card-header'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('typeAndTheirMappings')}
						</Typography>
					</Box>
					<OKRButton
						className='btn-link add-feedback-type-btn'
						icon={<AddIconSvg />}
						text={t('addFeedbackType')}
						title={t('addFeedbackType')}
						handleClick={(e) => createFeedbackType(e)}
					/>
				</Box>
				<Box className='feedback-types-area'>
					<Box className='okr-list-panel-head'>
						<List component='ul'>
							<ListItem className='feedback-types-col1'>
								<Typography variant='body2' className='sort-title'>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('feedbackTypeName')}</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='feedback-types-col2'>
								<Typography variant='body2' className='sort-title'>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('createdBy')}</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='feedback-types-col3'>
								<Typography variant='body2' className='sort-title'>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('statusLabel')}</span>
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
					<Box className='feedback-types-listing-content'>
						<Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
							<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel1bh-content' id='panel1bh-header'>
								<List component='ul'>
									<ListItem className={`feedback-types-col1 ${isEditFeedbackType ? 'feedback-types-edit-col' : ''}`}>
										{isCreateFeedbackType ? (
											<TextField className='feedback-types-text-field' placeholder={t('addFeedbackType')} fullWidth />
										) : isEditFeedbackType ? (
											<>
												<TextField className='feedback-types-text-field' placeholder={t('addFeedbackType')} fullWidth />
												<Box className='edit-feedback-types-actions'>
													<OKRButton
														handleClick={(e) => cancelEditFeedbackType(e)}
														className='feedback-types-cancel-btn'
														icon={<CancelIcon />}
													/>
													<OKRButton
														handleClick={(e) => cancelEditFeedbackType(e)}
														className='feedback-types-save-btn'
														icon={<TickIcon />}
													/>
												</Box>
											</>
										) : (
											<>
												<Typography>Regular Feedback</Typography>
												<Box className='feedback-types-listing-actions'>
													<OKRButton
														handleClick={(e) => editFeedbackType(e)}
														icon={<EditIcon />}
														title={t('editLabel')}
													/>
													<OKRButton icon={<DeleteIcon />} title={t('delete')} />
													<PopperMenu
														popperClassName={'popper-menu feedback-type-menu'}
														anchorEl={anchorEl}
														handleClose={handleFeedbackMenuClose}
														includeKebabMenu={true}
														menuClicked={popperMenuClicked}
														setPopperMenuClicked={setPopperMenuClicked}
														btnId={`type-more-btn`}
														{...props}
														children={
															<>
																<ListItem
																	onClick={(e) => {
																		handleFeedbackCategoryDrawerOpen(e);
																	}}
																>
																	<ListItemAvatar>
																		<AddIconSvg />
																	</ListItemAvatar>
																	<ListItemText primary={t('addCategory')} />
																</ListItem>
															</>
														}
													/>
												</Box>
											</>
										)}
									</ListItem>
									<ListItem className='feedback-types-col2'>
										<Box className='feedback-types-chip'>
											<Chip label={t('defaultLabel')} />
										</Box>
									</ListItem>
									<ListItem className='feedback-types-col3'>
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
							</AccordionSummary>
							<AccordionDetails>
								<FeedbackCategorySettings />
							</AccordionDetails>
						</Accordion>
					</Box>
				</Box>
			</Box>
			{openAddFeedbackCategoryDrawer ? (
				<CreateFeedbackcategory {...props} handleAdminFeedbackDrawerClose={handleFeedbackCategoryDrawerClose} />
			) : (
				<></>
			)}
		</>
	);
};
