import React, { useState, useEffect, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Box,
	FormLabel,
	Link,
	TextField,
	Typography,
} from '@material-ui/core';
import '../../../styles/pages/performance-development/performance-improvement-plan.scss';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { SearchUserPopover } from '../../Common/SearchUserPopover';
import { CalendarIcon, DocumentIcon, NameRenameIcon } from '../../../config/svg/CommonSvgIcon';
import { UploadDocuments } from '../Common/UploadDocuments';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import CkEditor from '../../Common/CkEditor/CkEditor';

export const PerformanceImprovementPlan = (props: any) => {
	const { t } = useTranslation();
	const [expanded, setExpanded] = useState<any>('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};
	return (
		<Box className='pip-area'>
			<Box className='pip-header-area'>
				<Box className='back-to-main'>
					<Typography variant='body2'>
						<Link id='back-btn'>
							<BackArrow /> {t('back')}
						</Link>
					</Typography>
				</Box>
				<Typography variant='body2'>{t('createPipLabel')}</Typography>
			</Box>
			<Box className='pip-content-area'>
				<Accordion
					className='pip-accordion-panel full-rectangular-card'
					square
					expanded={expanded === 'panel1'}
					onChange={handleChange('panel1')}
				>
					<AccordionSummary aria-controls='panel1d-content' id='panel1d-header'>
						<Typography variant='h4'>
							{t('detailsText')}
							<i style={{ color: 'red' }}>*</i>
						</Typography>
					</AccordionSummary>
					<AccordionDetails>
						<Box className='pip-details-area'>
							<Box className='pip-details-left'>
								<Box className='pip-input-field'>
									<SearchUserPopover
										{...props}
										popperAddClassName={'user-quick-search-popover'}
										customId={'pip-search-field'}
									/>
								</Box>
								<Box className='pip-input-field'>
									<TextField
										id='pip-title'
										label={
											<Fragment>
												<NameRenameIcon />
												{t('titleLabel')}
												<i style={{ color: 'red' }}>*</i>
											</Fragment>
										}
										className='helperText-bottom'
										maxRows={3}
										multiline
										placeholder={t('enterTitleText')}
										inputProps={{ maxLength: 150 }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{
											'aria-label': t('titleLabel'),
											disableUnderline: true,
										}}
									/>
									<Typography variant='h6' className='input-label-pad'>
										50 {t('charactersRemaining')}
									</Typography>
								</Box>
								<Box className='pip-input-field'>
									<TextField
										id='pip-summary'
										label={
											<Fragment>
												<DocumentIcon />
												{t('summaryLabel')}
											</Fragment>
										}
										className='helperText-bottom'
										maxRows={3}
										multiline
										placeholder={t('explainReasonText')}
										inputProps={{ maxLength: 150 }}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{
											'aria-label': t('summaryLabel'),
											disableUnderline: true,
										}}
									/>
								</Box>
								<Box className='pip-input-field'>
									<FormLabel id='pip-timeframe' component='legend'>
										<CalendarIcon />
										{t('timeframeLabel')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									{/* <ReactDateRangePicker
										isDateRangeTextFieldVisible={true}
										bottomChildComponent={<></>}
										isCycleVisible={true}
										isCycleDisable={true}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.TWO}
										showBottomText={true}
									/> */}
								</Box>
								<Box className='pip-input-field'>
									<FormLabel id='pip-review-dates' component='legend'>
										<CalendarIcon />
										{t('reviewDates')}
										<i style={{ color: 'red' }}>*</i>
									</FormLabel>
									<Box className='review-date-box'></Box>
								</Box>
							</Box>
							<Box className='pip-details-right'>
								<Box className='form-details-right'>
									<UploadDocuments {...props} />
								</Box>
							</Box>
						</Box>
					</AccordionDetails>
				</Accordion>
				<Accordion
					className='pip-accordion-panel full-rectangular-card'
					square
					expanded={expanded === 'panel2'}
					onChange={handleChange('panel2')}
				>
					<AccordionSummary aria-controls='panel2d-content' id='panel2d-header'>
						<Typography variant='h4'>
							{t('areaOfImprovements')}
							<i style={{ color: 'red' }}>*</i>
						</Typography>
					</AccordionSummary>
					<AccordionDetails>
						<Box className='pip-improvements-area'>
							<CkEditor
								placeholder={t('expectationsAndPlan')}
								showEmoticons={true}
								value={''}
								handleEditorChange={(value: string) => {}}
							/>
						</Box>
					</AccordionDetails>
				</Accordion>
				<Accordion
					className='pip-accordion-panel full-rectangular-card'
					square
					expanded={expanded === 'panel3'}
					onChange={handleChange('panel3')}
				>
					<AccordionSummary aria-controls='panel3d-content' id='panel3d-header'>
						<Typography variant='h4'>
							{t('tasksLabel')}
							<i style={{ color: 'red' }}>*</i>
						</Typography>
					</AccordionSummary>
					<AccordionDetails>
						<Box className='pip-tasks-area'>
							<Typography>
								Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet
								blandit leo lobortis eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
								malesuada lacus ex, sit amet blandit leo lobortis eget.
							</Typography>
						</Box>
					</AccordionDetails>
				</Accordion>
			</Box>
		</Box>
	);
};
