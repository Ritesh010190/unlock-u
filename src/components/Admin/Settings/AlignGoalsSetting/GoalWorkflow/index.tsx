import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Box,
	Chip,
	FormControlLabel,
	FormLabel,
	Grow,
	InputAdornment,
	Radio,
	RadioGroup,
	TextField,
} from '@material-ui/core';
import { EmailIcon, NameIcon, ReportingToIcon } from '../../../../../config/svg/formElementIcons';
import { SearchIcon } from '../../../../../config/svg/CommonSvgIcon';
import { ReversalStageDropdown } from './ReversalStageDropdown';
import { OKRButton } from '../../../../Common/OKRButton';

export const GoalWorkflow: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [radioButtonDefaultValue, setRadioButtonDefaultValue] = useState<any>('1');
	const [allEmpChecked, setAllEmployeeChecked] = useState<any>(false);

	const handleRadioButtonChange = (e: any) => {
		const { target } = e;
		setRadioButtonDefaultValue(target.value);
		setAllEmployeeChecked(target.checked && target.value === '1' ? false : true);
	};
	return (
		<Box className='goal-workflow-settings-area'>
			<Box className='full-rectangular-card'>
				<Box className='goal-workflow-type'>
					<FormLabel component='legend'>{t('selectCycle')}</FormLabel>
				</Box>
				<Box className='goal-workflow-radio-box'>
					<RadioGroup
						row
						aria-label='workflowEmployee'
						name='workflowEmployee'
						value={`${radioButtonDefaultValue}`}
						onChange={(e) => handleRadioButtonChange(e)}
					>
						<FormControlLabel value={'1'} control={<Radio />} label={t('AllTabLabel')} />
						<FormControlLabel value={'2'} control={<Radio />} label={t('employeeLabel')} />
					</RadioGroup>
				</Box>
				{allEmpChecked === true ? (
					<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
						<>
							<Box className='settings-fields'>
								<Box className='settings-fields-col current-stage-col'>
									<FormLabel component='legend'>{t('currentStage')}</FormLabel>
									<Box className='goal-stage-status'>
										<Chip className='lagging-chip' label={'Approved'} />
									</Box>
								</Box>
							</Box>
							<Box className='settings-fields'>
								<Box className='settings-fields-col'>
									<FormLabel component='legend'>{t('revertToStage')}</FormLabel>
									<ReversalStageDropdown />
								</Box>
							</Box>
						</>
					</Grow>
				) : (
					<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
						<Box>
							<Box className='goal-workflow-search'>
								<TextField
									className='search-text-field'
									id='user-src-field'
									placeholder={t('searchText')}
									fullWidth
									InputProps={{
										startAdornment: (
											<InputAdornment position='start'>
												<SearchIcon />
											</InputAdornment>
										),
									}}
								/>
							</Box>
							<Box className='settings-fields settings-fields-col3'>
								<Box className='settings-fields-col'>
									<TextField
										fullWidth
										id='firstName'
										className='field-col2'
										label={
											<Fragment>
												<NameIcon />
												{t('nameLabel')}
											</Fragment>
										}
										disabled={true}
										value={'Ritesh Shrivastava'}
										name={t('nameLabel')}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('nameLabel'), disableUnderline: true }}
									/>
								</Box>
								<Box className='settings-fields-col'>
									<TextField
										fullWidth
										id='emailAddress'
										className='field-col2'
										label={
											<Fragment>
												<EmailIcon />
												{t('emailAddressLabel')}
											</Fragment>
										}
										disabled={true}
										value={'ritesh.shrivastava@infoprolearning.com'}
										name={t('emailAddressLabel')}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{
											'aria-label': t('emailAddressPlaceholder'),
											disableUnderline: true,
										}}
									/>
								</Box>
								<Box className='settings-fields-col'>
									<TextField
										fullWidth
										id='reportingManager'
										className='field-col2'
										label={
											<Fragment>
												<ReportingToIcon />
												{t('reportingManager')}
											</Fragment>
										}
										disabled={true}
										value={'Kamlesh Shrivastava'}
										name={t('reportingManager')}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('reportingManager'), disableUnderline: true }}
									/>
								</Box>
							</Box>
						</Box>
					</Grow>
				)}
			</Box>
			<Box className='goal-settings-actions'>
				<OKRButton className='btn-link' id='cancel-btn' text={t('cancelBtn')} />
				<OKRButton className='btn-primary' id='save-btn' text={t('saveBtn')} />
			</Box>
		</Box>
	);
};
