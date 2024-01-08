import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Avatar,
	Box,
	Checkbox,
	Chip,
	ClickAwayListener,
	FormLabel,
	List,
	ListItem,
	ListItemAvatar,
	ListItemIcon,
	ListItemText,
	Typography,
} from '@material-ui/core';
import '../../../styles/pages/performance-development/upload-documents.scss';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon, CalendarIcon } from '../../../config/svg/CommonSvgIcon';
import { GiveFeedbackIcon } from '../../../config/svg/PersonalFeedbackSvg';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';

export const LinkToFeedbackDropdown = (props: any) => {
	const { t } = useTranslation();
	const [openFeedbackDropdown, setOpenFeedbackDropdown] = React.useState<Boolean>(false);

	const handleFeedbackDropdown = () => {
		// setOpenFeedbackDropdown((prev: Boolean) => !prev);
	};
	const handleFeedbackClickAway = () => {
		setOpenFeedbackDropdown(false);
	};

	return (
		<Box className='link-feedback-dropdown'>
			<FormLabel id='link-feedback' component='legend' className='form-label'>
				<GiveFeedbackIcon />
				{t('Link to Feedback')}
			</FormLabel>
			<Box className={`ques-type-selection custom-type-dropdown-top ${openFeedbackDropdown ? 'active' : ''}`}>
				{/* <OKRButton
					className={'dropdown-button button-placeholder'}
					text={'- Select -'}
					icon={<BottomArrowIcon />}
					handleClick={() => handleFeedbackDropdown()}
				></OKRButton> */}
				<Box
					className={`dropdown-button button-placeholder ${openFeedbackDropdown ? 'active' : ''}`}
					onClick={() => handleFeedbackDropdown()}
				>
					<span className='dropdown-icon'>
						<BottomArrowIcon />
					</span>
					<Typography className='placeholder-txt'>- Select -</Typography>
					<Box className='selected-chip'>
						{/* <Chip
							className='default-gray-chip default-red-chip'
							label={'Sales Boost: Accelerating Performance Result'}
						/>
						<Chip className='default-gray-chip default-red-chip' label={'Professional Conduct Reminder'} />
						<Chip
							className='default-gray-chip default-red-chip'
							label={'Sales Boost: Accelerating Performance Result'}
						/>
						<span className='btn-count'>+2</span> */}
					</Box>
				</Box>
				{openFeedbackDropdown && (
					<ClickAwayListener onClickAway={handleFeedbackClickAway}>
						<Box className='ques-type-dropdown'>
							{/* <List component='div' disablePadding>
								<ListItem component='div' className={''}>
									<ListItemIcon>
										<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} id={`feedback-checkbox-`} />
									</ListItemIcon>
									<ListItemText className='feedback-details' disableTypography>
										<Box className='team-info'>
											<Chip className='default-gray-chip default-blue-chip' label={'Review'} />
											<Typography variant='h4'>Sales Boost: Accelerating Performance Result</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												<CalendarIcon /> July 30, 2020 - Aug 16, 2020
											</Typography>
										</Box>
									</ListItemText>
								</ListItem>
								<ListItem component='div' className={''}>
									<ListItemIcon>
										<Checkbox icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} id={`feedback-checkbox-`} />
									</ListItemIcon>
									<ListItemText className='feedback-details' disableTypography>
										<Box className='team-info'>
											<Chip className='default-gray-chip default-blue-chip' label={'Review'} />
											<Typography variant='h4'>Sales Boost: Accelerating Performance Result</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												<CalendarIcon /> July 30, 2020 - Aug 16, 2020
											</Typography>
										</Box>
									</ListItemText>
								</ListItem>
							</List> */}
						</Box>
					</ClickAwayListener>
				)}
			</Box>
		</Box>
	);
};
