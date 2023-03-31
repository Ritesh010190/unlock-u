import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	Checkbox,
	ClickAwayListener,
	FormLabel,
	List,
	ListItem,
	ListItemText,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BottomArrowIcon, CalendarIcon } from '../../../config/svg/CommonSvgIcon';
import { ErrorIcon } from '../../../config/svg/formElementIcons';
import { PerspectiveSOIcon, StrategicObjIcon } from '../../../config/svg/CommonSvg';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import { OKRButton } from '../../Common/OKRButton';

export const Attributes: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	return (
		<Box className='so-attribute-tab'>
			<Box className='drawer-input-field helperText-bottom'>
				<FormLabel id='set-a-duration' component='legend'>
					<CalendarIcon />
					{t('timeframeLabel')}
				</FormLabel>
				<Box className={`okr-team-dropdown ${open ? 'active' : ''}`}>
					<OKRButton
						className={'dropdown-button'}
						text={'Select Your Team'}
						icon={<BottomArrowIcon />}
						handleClick={handleClick}
					></OKRButton>
					{open && (
						<ClickAwayListener onClickAway={handleClickAway}>
							<Box className='team-dropdown'>
								<Box className='dropdown-head'></Box>
								<List component='div' disablePadding>
									<ListItem component='div' key={'key'} id={`team-list-`}>
										<ListItemText className='team-details' disableTypography>
											<Typography variant='h4'>{'8 Jan, 2023 - 31 Dec, 2028'}</Typography>
										</ListItemText>
									</ListItem>
								</List>
								<Box className='dropdown-bottom-link'>
									<OKRButton
										id={'edit-btn'}
										className={'action-btn'}
										icon={<CalendarIcon />}
										text={t('Create Timeframe')}
									/>
									{/* <Typography>
										<CalendarIcon /> {t('')}
									</Typography> */}
								</Box>
							</Box>
						</ClickAwayListener>
					)}
				</Box>
			</Box>
			<Box className='drawer-blue-bg-full'>
				<Box className='drawer-form-fields-group'>
					<Box className='drawer-input-field '>
						<TextField
							fullWidth
							className='helperText-bottom'
							id='so-name-label'
							label={
								<Fragment>
									<StrategicObjIcon />
									{t('strategicObjNameLabel')}
								</Fragment>
							}
							placeholder={t('strategicObjPlaceholder')}
							name='formName'
							value={''}
							//onChange={}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('strategicObjPlaceholder'), disableUnderline: true }}
							// error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon />
							// 	</>
							// }
						/>
					</Box>
					<Box className='drawer-input-field '>
						<FormLabel id='perspective-so' component='legend'>
							<PerspectiveSOIcon />
							{t('perspectiveSO')}
						</FormLabel>
						<FormGroup aria-label='position' row className='checkbox-btn-style'>
							<FormControlLabel value='top' control={<Checkbox />} label='Finance' />
							<FormControlLabel value='start' control={<Checkbox />} label='Customer' />
							<FormControlLabel value='bottom' control={<Checkbox />} label='Internal Process' />
							<FormControlLabel value='end' control={<Checkbox />} label='Learning & Growth' />
							<FormControlLabel value='end' control={<Checkbox />} label='Culture' />
							<FormControlLabel value='end' control={<Checkbox />} label='Leadership' />
						</FormGroup>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
