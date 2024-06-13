import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Box,
	FormControlLabel,
	FormLabel,
	InputAdornment,
	Radio,
	RadioGroup,
	Switch,
	Tab,
	Tabs,
	TextField,
} from '@material-ui/core';
import { EmailIcon, NameIcon, ReportingToIcon } from '../../../../../config/svg/formElementIcons';
import { SearchIcon } from '../../../../../config/svg/CommonSvgIcon';
import { SearchPeopleIcon } from '../../../../../config/svg/MyGoalSvg';
import { ReversalStageDropdown } from './ReversalStageDropdown';

export const GoalWorkflow: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='goal-workflow-settings-area'>
			<Box className='full-rectangular-card'>
				<Box className='goal-workflow-type'>
					<FormLabel component='legend'>{t('selectCycle')}</FormLabel>
				</Box>
				<Box className='goal-workflow-radio-box'>
					<RadioGroup row aria-label='workflowEmployee' name='workflowEmployee'>
						<FormControlLabel control={<Radio />} label={t('AllTabLabel')} checked={true} />
						<FormControlLabel control={<Radio />} label={t('employeeLabel')} checked={false} />
					</RadioGroup>
				</Box>
				<Box className='goal-workflow-search'>
					<FormLabel>
						<SearchPeopleIcon />
						{t('searchEmployee')}
					</FormLabel>
					<TextField
						className='search-text-field'
						id='user-src-field'
						placeholder={t('searchText')}
						fullWidth
						//value={searchValue}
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
				<Box className='settings-fields'>
					<FormLabel component='legend'>{t('revertToStage')}</FormLabel>
					{/* <ReversalStageDropdown /> */}
				</Box>
			</Box>
		</Box>
	);
};
