import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, ClickAwayListener, FormLabel, List, ListItem, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { OKRButton } from '../../../Common/OKRButton';
import { BottomArrowIcon } from '../../../../config/svg/CommonSvgIcon';
import { StatusIcon } from '../../../../config/svg/CommonSvg';

export const Resolve = (props: any) => {
	const { t } = useTranslation();
	const [openStatusDropdown, setOpenStatusDropdown] = React.useState<Boolean>(false);

	const handleFeedbackDropdown = () => {
		setOpenStatusDropdown((prev: Boolean) => !prev);
	};
	const handleFeedbackClickAway = () => {
		setOpenStatusDropdown(false);
	};

	return (
		<Box className='full-rectangular-card pip-view-resolve'>
			<Box className='resolve-edit-mode'>
				<FormLabel id='link-feedback' component='legend' className='form-label'>
					<StatusIcon />
					{t('Status')}
					<i style={{ color: '#ff0000' }}>*</i>
				</FormLabel>
				<Box className={`ques-type-selection custom-type-dropdown-top ${openStatusDropdown ? 'active' : ''}`}>
					<OKRButton
						className={'dropdown-button button-placeholder'}
						text={'- Select -'}
						icon={<BottomArrowIcon />}
						handleClick={() => handleFeedbackDropdown()}
					></OKRButton>

					{openStatusDropdown && (
						<ClickAwayListener onClickAway={handleFeedbackClickAway}>
							<Box className='ques-type-dropdown'>
								<List component='div' disablePadding>
									<ListItem component='div' className={''}>
										<Typography>Successfully Cleared</Typography>
									</ListItem>
									<ListItem component='div' className={''}>
										<Typography>Terminate</Typography>
									</ListItem>
								</List>
							</Box>
						</ClickAwayListener>
					)}
				</Box>
				<CkEditor placeholder={t('expectationsAndPlan')} showEmoticons={true} value={''} />
				<Box className='action-btn'>
					<OKRButton className={'btn-link'} id={'btn-cancel'} text={t('cancelBtn')} />
					<OKRButton className={'btn-primary'} id={'btn-publish'} text={t('submit')} />
				</Box>
			</Box>
			<Box className='resolve-read-mode'>
				<Box className='user-info'>
					<Typography variant='h4' className='font-weight-normal'>
						Natalie Smith
					</Typography>
					<Typography variant='h6' className='font-weight-normal'>
						Second ago
					</Typography>
				</Box>
				<Box className='long-text'>
					Congratulations on your dedication and hard work to address the concerns raised in the feedback. Your
					commitment to improvement has not gone unnoticed. Keep up the positive momentum, and we're confident that
					you'll continue to excel. Your resilience and growth are truly commendable.
				</Box>
			</Box>
		</Box>
	);
};
