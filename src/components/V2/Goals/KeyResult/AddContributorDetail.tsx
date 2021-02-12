import React, { useState } from 'react';
import { Box, FormLabel, InputAdornment, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import DatePicker from '../../../Common/DatePicker';
import { BooleanIcon, CurrencyIcon, NoUnitsIcon, NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { Enums } from '../../../../config/enums';
import { formatDate } from '../../../../config/utils';
import '../style.scss';

export const AddContributorDetail: React.FC<any> = (props) => {
	const {
		keyData,
		durationCycleDetail,
		objectiveStartDate,
		objectiveEndDate,
		onHandleCancelClick,
		onSaveContributorDetailClick,
		selectedContributorDetails,
		okrMasterData,
		keyAttribute,
		getCurrencyIcon,
	} = props;
	const { t } = useTranslation();
	const contributorObject = {
		employeeId: Boolean(selectedContributorDetails) ? selectedContributorDetails.employeeId : 0,
		assignmentTypeId: 0,
		keyResult: keyData?.keyDescription,
		score: 0,
		startDate: null,
		dueDate: null,
		currentValue: 0,
		targetValue: 0,
		message: '',
	};
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krContributorDetail, setKRContributorDetail] = useState<any>(contributorObject);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [krAttrDateError, setKRAttrDateError] = useState<any>({
		error: '',
		helperText: '',
	});

	const checkNumber = (value: any) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (Boolean(keyData) && keyData.currencyId === 2) {
			// this is for decimal
			if (value === '' || regexpWithDecimal.test(value)) {
				return parseFloat(value);
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
				return parseInt(!Boolean(value) ? 0 : value);
			}
		}
	};
	const onHandleSaveClick = (event: any) => {
		onSaveContributorDetailClick && onSaveContributorDetailClick(event, krContributorDetail);
	};
	const MetricDetail = () => {
		const { metricMasters } = okrMasterData;
		const selectedMetricId = keyAttribute?.metricId
			? keyAttribute.metricId
			: keyData?.metricId === 0
			? 5
			: keyData?.metricId;
		const selectedCurrencyId = keyAttribute?.currencyId ? keyAttribute.currencyId : keyData?.currencyId;
		let selectedCurrencyDetail: any = {};
		const selectedMetric =
			metricMasters && metricMasters.length
				? metricMasters.find((item: any) => item.metricId === selectedMetricId)
				: null;
		if (selectedMetric && selectedMetric?.name === 'Currency') {
			const { metricDataMaster } = selectedMetric;
			const selectedCurrency =
				metricDataMaster && metricDataMaster.length
					? metricDataMaster.find((item: any) => item.dataId === selectedCurrencyId)
					: null;
			selectedCurrencyDetail = selectedCurrency;
		}

		return (
			<Box display='flex'>
				<OKRButton
					className={`measure-btn currency-btn active`}
					icon={
						selectedMetric && selectedMetric?.name === 'Percentage' ? (
							<PercentageIcon />
						) : selectedMetric && selectedMetric?.name === 'Numbers' ? (
							<NumbersIcon />
						) : selectedMetric && selectedMetric?.name === 'Currency' ? (
							<CurrencyIcon />
						) : selectedMetric && selectedMetric?.name === 'Boolean' ? (
							<BooleanIcon />
						) : selectedMetric && selectedMetric?.name === 'NoUnits' ? (
							<NoUnitsIcon />
						) : (
							<></>
						)
					}
					text={selectedMetric.name}
					disabled={true}
				/>
				{selectedMetric.name === 'NoUnits' || selectedMetric.name === 'Boolean' ? (
					<></>
				) : (
					<Box className='kr-metrics-fileds'>
						<Box display='flex'>
							<TextField
								value={krContributorDetail.currentValue || ''}
								className='current-value'
								label={t('current')}
								placeholder={keyData.currencyId === 1 ? '0.00' : '0'}
								fullWidth
								onChange={(event: any) => {
									const { value } = event?.target;
									setKRContributorDetail({ ...krContributorDetail, currentValue: checkNumber(value) });
								}}
								InputLabelProps={{
									shrink: true,
								}}
								inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											{selectedMetric.name === 'Percentage' ? (
												<PercentageIcon />
											) : selectedMetric.name === 'Numbers' ? (
												<NumbersIcon />
											) : (
												getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')
											)}
										</InputAdornment>
									),
								}}
							/>
							<Box className='matrics-field-seprator' component='span'>
								{'/'}
							</Box>
							<TextField
								value={krContributorDetail.targetValue || ''}
								className='target-value'
								label={'Target'}
								placeholder={keyData.currencyId === 1 ? '0.00' : '0'}
								fullWidth
								onChange={(event: any) => {
									const { value } = event?.target;
									setKRContributorDetail({ ...krContributorDetail, targetValue: checkNumber(value) });
								}}
								InputLabelProps={{
									shrink: true,
								}}
								inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											{selectedMetric.name === 'Percentage' ? (
												<PercentageIcon />
											) : selectedMetric.name === 'Numbers' ? (
												<NumbersIcon />
											) : (
												getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')
											)}
										</InputAdornment>
									),
								}}
							/>
						</Box>
					</Box>
				)}
			</Box>
		);
	};

	return (
		<Box className='kr-assign-contributor-attr'>
			<form className='okr-attributes-form' noValidate autoComplete='off'>
				<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
					<TextField
						className='add-kr kr-add'
						value={krContributorDetail.keyResult}
						multiline
						rows={2}
						label={t('keyResultTab')}
						InputProps={{ 'aria-label': t('keyResultTab'), disableUnderline: true }}
						disabled={true}
					/>
				</Box>
				<Box className='date-settings'>
					<DatePicker
						id={'kr-contributor-start-date'}
						value={krContributorDetail.startDate || objectiveStartDate}
						handleDateChange={(date: any) => {
							setOpenCalender(false);
							setKRContributorDetail({ ...krContributorDetail, startDate: formatDate(new Date(date)) });
						}}
						name={''}
						showLabel={false}
						minDate={new Date(keyAttribute?.startDate || keyData.startDate || new Date())}
						maxDate={new Date(keyAttribute?.dueDate || keyData.dueDate || new Date())}
						error={krAttrDateError?.error || ''}
						helperText={krAttrDateError?.helperText || ''}
						format='MMM d, yyyy'
						open={openCalender}
						disableToolbar={false}
						durationCycleDetail={durationCycleDetail}
						handleEndOfMonthDateSelection={(details: any) => {
							setOpenCalender(false);
							setKRContributorDetail({
								...krContributorDetail,
								startDate: formatDate(new Date(details.endOfMonthDate)),
							});
						}}
						module='key-attribute'
					/>
					<DatePicker
						id={'kr-contributor-due-date'}
						value={krContributorDetail.dueDate || objectiveEndDate}
						handleDateChange={(date: any) => {
							setKRContributorDetail({ ...krContributorDetail, dueDate: formatDate(new Date(date)) });
							setOpenCalender(false);
						}}
						name={''}
						showLabel={true}
						minDate={new Date(keyAttribute?.startDate || keyData.startDate || new Date())}
						maxDate={new Date(keyAttribute?.dueDate || keyData.dueDate || new Date())}
						error={''}
						helperText={''}
						format='MMM d, yyyy'
						open={openCalender}
						disableToolbar={false}
						durationCycleDetail={durationCycleDetail}
						handleEndOfMonthDateSelection={(details: any) => {
							setKRContributorDetail({ ...krContributorDetail, dueDate: formatDate(new Date(details.endOfMonthDate)) });
							setOpenCalender(false);
						}}
						module='key-attribute'
					/>
				</Box>
				<Box className='obj-assign-to'>
					<FormLabel component='legend'>{t('manageProgress')}</FormLabel>
					<MetricDetail />
				</Box>
				<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
					<TextField
						className='add-kr'
						value={krContributorDetail?.message}
						onChange={(event: any) => {
							const { value } = event.target;
							setKRContributorDetail({ ...krContributorDetail, message: value });
						}}
						multiline
						rows={2}
						label={t('addMessage')}
						InputProps={{ 'aria-label': t('addMessage'), disableUnderline: true }}
					/>
				</Box>
			</form>
			<Box className='drawer-footer-actions' display='flex' justifyContent='flex-end'>
				<OKRButton className='button-blue-text' text={t('cancelBtn')} handleClick={onHandleCancelClick} />
				<OKRButton disabled={false} className='button-blue-filled' text={t('addBtn')} handleClick={onHandleSaveClick} />
			</Box>
		</Box>
	);
};
