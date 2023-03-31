import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	Checkbox,
	ClickAwayListener,
	FormLabel,
	List,
	ListItem,
	ListItemText,
	MenuItem,
	Select,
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
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';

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
		<Box className='so-attributes'>
			<Box className='drawer-input-field helperText-bottom drawer-date-field'>
				<FormLabel id='set-a-duration' component='legend'>
					<CalendarIcon />
					{t('timeframeLabel')}
				</FormLabel>
				<ReactDateRangePicker
					type={'ContributorList'}
					selectedCycleDetails={{}}
					startDateValue={null}
					endDateValue={null}
					minimumDate={new Date()}
					maximumDate={new Date()}
					isDateRangeTextFieldVisible={true}
					isOnlyDueDateVisible={false}
					allCycleDetails={[]}
					isCycleVisible={false}
					isEndOfMonthVisible={false}
					numberOfCalendars={2}
					selectionType={'range'}
					selectedDateRange={() => {}}
					setSelectedDateRange={() => {}}
					placeholderText={t('timeFramePlaceholdar')}
				/>
				{/* //dropdown of timeframe */}
				<Box className={`okr-team-dropdown dropdown-list-item ${open ? 'active' : ''}`}>
					<OKRButton
						className={'dropdown-button'}
						text={'8 Jan, 2023 - 31 Dec, 2024'}
						icon={<BottomArrowIcon />}
						handleClick={handleClick}
					></OKRButton>
					{open && (
						<ClickAwayListener onClickAway={handleClickAway}>
							<Box className='team-dropdown'>
								{/* <Box className='dropdown-head'></Box> */}
								<List component='div' disablePadding>
									<ListItem component='div' key={'key'} id={`time-frame-list-`}>
										<ListItemText>8 Jan, 2023 - 31 Dec, 2024</ListItemText>
									</ListItem>
									<ListItem component='div' key={'key'} id={`time-frame-list-`}>
										<ListItemText>8 Jan, 2023 - 31 Dec, 2025</ListItemText>
									</ListItem>
									<ListItem component='div' key={'key'} id={`time-frame-list-`}>
										<ListItemText>8 Jan, 2023 - 31 Dec, 2026</ListItemText>
									</ListItem>
								</List>
								<Box className='dropdown-bottom-link'>
									<OKRButton
										id={'create-timeframe-btn'}
										className={'btn-link-type1'}
										icon={<CalendarIcon />}
										text={t('createTimeframe')}
									/>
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
