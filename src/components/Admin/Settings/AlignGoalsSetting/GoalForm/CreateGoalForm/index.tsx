import React, { useEffect, useState } from 'react';
import {
	Box,
	Collapse,
	FormControlLabel,
	FormLabel,
	Link,
	Switch,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { DeleteIcon, RightArrowIcon, TickIcon, WeightageIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { CancelIcon } from '../../../../../../config/svg/Action';
import { CreateGoalSettings } from './CreateGoalSettings';

export const CreateGoalForm: React.FC<any> = (props: any) => {
	const { setGoalFormOpen, setTabSelected, refObject } = props;

	const { t } = useTranslation();
	const [isExpand, setIsExpand] = useState<boolean>(false);

	const handleBackButtonOnClick = () => {
		setGoalFormOpen(false);
		setTabSelected(1);
	};
	const handleExpandCollapse = () => {
		setIsExpand((prev) => !prev);
	};
	return (
		<>
			<Box className='create-goal-form'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='back-to-main' onClick={handleBackButtonOnClick}>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Typography variant='h2'>{t('goalFormCreation')}</Typography>
					</Box>
				</Box>
				<Box className='full-rectangular-card create-goal-form-card'>
					<Box className='add-goal-form-wrapper'>
						<Box className='add-goal-form-field-edit'>
							<Typography variant='h4'>Bench Sales</Typography>
						</Box>
						<Box className='helperText-bottom add-goal-form-field'>
							<TextField className='add-goal-field' placeholder={t('addGoalFormName')} fullWidth />
							<Box className='add-goal-form-actions'>
								<OKRButton className='add-goal-cancel-btn' icon={<CancelIcon />} />
								<OKRButton className='add-goal-save-btn' icon={<TickIcon />} />
							</Box>
						</Box>
					</Box>
					<Box className='weightage-toggle-wrapper'>
						<Box className='weightage-switch'>
							<FormControlLabel
								control={<Switch name='categoryWeightage' checked={false} />}
								label={t('categoryWeightage')}
								labelPlacement='end'
								className='toggle-label'
							/>
						</Box>
						<Box className='weightage-switch'>
							<FormControlLabel
								control={<Switch name='goalWeightage' checked={false} />}
								label={t('goalWeightage')}
								labelPlacement='end'
								className='toggle-label'
							/>
						</Box>
					</Box>
				</Box>
				<Box className={`full-rectangular-card create-cat-goal-list-row ${isExpand ? 'expand-row' : ''}`}>
					<Box className='create-category-head'>
						<Box className={`rotating-arrow`} onClick={handleExpandCollapse}>
							<RightArrowIcon />
						</Box>
						<Box className='create-category-title'>
							<Typography variant='subtitle2' className='section-count input-label-pad'>
								{t('categoryLabel')} 1 of 1
							</Typography>
							<Box className='section-title-wrap'>
								<Box className='title-read-mode'>
									<Typography>Growth & Development</Typography>
								</Box>
							</Box>
							<Box className='section-title-wrap'>
								<Box className='title-edit-mode'>
									<TextField
										id='section-title'
										className='error-top-pos'
										maxRows={3}
										multiline
										placeholder={t('addCategoryName')}
										name={t('addCategoryName')}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{
											'aria-label': t('addCategoryName'),
											disableUnderline: true,
										}}
									/>
								</Box>
							</Box>
						</Box>
						<Box className='weightage-wrapper'>
							<Box className='weightage-field'>
								<TextField
									fullWidth
									className='helperText-bottom'
									placeholder={t('enterWeightage')}
									label={
										<>
											<WeightageIcon /> <Typography>{t('weightageLabel')}</Typography>
										</>
									}
									name={t('weightageLabel')}
									InputLabelProps={{
										shrink: true,
									}}
									inputProps={{
										maxLength: 3,
									}}
									InputProps={{
										'aria-label': t('weightageLabel'),
										disableUnderline: true,
									}}
								/>
							</Box>
							<OKRButton icon={<DeleteIcon />} className='editIcon' title={t('delete')} />
						</Box>
					</Box>
					<Collapse className='create-goal-content' in={isExpand} timeout='auto'>
						<Box className='create-goal-content-inner'>
							<CreateGoalSettings />
						</Box>
					</Collapse>
				</Box>
				<Box className='create-goal-form-actions'>
					<OKRButton className='btn-link' id='save-as-draft' text={t('saveAsDraft')} />
					<OKRButton className='btn-primary' id='save-btn' text={t('saveBtn')} />
				</Box>
			</Box>
		</>
	);
};
