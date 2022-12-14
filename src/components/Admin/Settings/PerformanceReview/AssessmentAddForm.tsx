import React, { Fragment, useState } from 'react';
import { Box, ClickAwayListener, FormLabel, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ErrorIcon } from '../../../../config/svg/formElementIcons';
import { BottomArrowIcon, RatingIcon, TemplateIcon, TickCircleIcon } from '../../../../config/svg/CommonSvgIcon';
import { InformationMessage } from '../../CommonComponent/InformationMessage';
import { AssessmentQuesList } from './AssessmentQuesList';
import { OKRButton } from '../../../Common/OKRButton';

export const AssessmentAddForm: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	return (
		<>
			<InformationMessage messageText={t('addFormInfo')} icon={true} />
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
							<Box className={`ques-type ${open ? 'active' : ''}`}>
								<FormLabel>
									<TickCircleIcon />
									{t('quesType')}
								</FormLabel>
								<Box className={`ques-type-selection ${open ? 'active' : ''}`}>
									<OKRButton
										className={'dropdown-button'}
										text={'Rating'}
										icon={<BottomArrowIcon />}
										handleClick={handleClick}
									></OKRButton>
									{open && (
										<ClickAwayListener onClickAway={handleClickAway}>
											<Box className='ques-type-dropdown '>
												<List component='div' disablePadding>
													<ListItem component='div' onClick={handleClick}>
														<Typography>Rating</Typography>
														<Typography variant='h6'>Rating answer</Typography>
														<Box className='star-rating'>
															<RatingIcon />
															<RatingIcon />
															<RatingIcon />
															<RatingIcon />
															<RatingIcon />
														</Box>
													</ListItem>
												</List>
											</Box>
										</ClickAwayListener>
									)}
								</Box>
							</Box>
							<AssessmentQuesList {...props} />
						</Box>
					</Box>
					<Box className='drawer-form-fields-group'>
						<Box className='drawer-input-field '>
							<Typography variant='h5'>{t('performFeedbackQes')}</Typography>
							<Typography className='short-des-text'>{t('quesCommentBox')}</Typography>
							<AssessmentQuesList {...props} />
						</Box>
					</Box>
				</Box>
				<Box className='drawer-input-field '>
					<Typography className='short-des-text'>{t('addFormNote')}</Typography>
				</Box>
			</Box>
		</>
	);
};
