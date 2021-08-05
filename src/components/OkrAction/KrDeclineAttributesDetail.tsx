import React, { useCallback, useEffect, useState } from 'react';
import { Avatar, Box, FormLabel, List, ListItem, TextField, Typography } from '@material-ui/core';
import {
	getFullName,
	getCurrencyIcon,
	getMonthDate,
	getRandomBackgroundColor,
	getRandomColor,
	getUserName,
} from '../../config/utils';
import { clone } from 'lodash';
import { Enums } from '../../config/enums';
import {
	BooleanIcon,
	CurrencyIcon,
	DollarIcon,
	EuroIcon,
	NoUnitsIcon,
	NumbersIcon,
	PercentageIcon,
	PoundIcon,
	RupeeIcon,
	YenIcon,
} from '../../config/svg/MyGoalSvg';
import { OKRButton } from '../Common/OKRButton';

export const KrDeclineAttributesDetail: React.FC<any> = (props) => {
	const {
		declineMessage,
		setDeclineMessage,
		okr,
		kr,
		setOrphanKRData,
		okrMasterData,
		orphanKRData,
		KRType,
		selectedMetricDetail,
	} = props;
	const [sourceContributor, setSourceContributor] = useState<any>();
	const keyData = KRType === 'WithParent' ? clone(kr) : clone(okr);

	useEffect(() => {
		const { metricId } = keyData;
		if (metricId) {
			const { metricMasters } = okrMasterData;
			const selectedMetricId = metricId ? metricId : keyData?.metricId === 0 ? 5 : keyData?.metricId;
			const selectedCurrencyId = keyData?.currencyId ? keyData.currencyId : keyData?.currencyId;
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
			setOrphanKRData({
				...orphanKRData,
				metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
				metricDescription: selectedMetric && selectedMetric?.description ? selectedMetric?.description : '',
				currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	useEffect(() => {
		const { contributors } = kr;
		if (contributors) {
			const sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			setSourceContributor(sourceData);
		} else {
			const { contributors } = okr;
			const sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			setSourceContributor(sourceData);
		}
	}, [okr, kr]);

	const callbackRef = useCallback((inputElement) => {
		setTimeout(() => {
			if (inputElement) {
				inputElement.value = '';
				inputElement.focus();
			}
		}, 100);
	}, []);

	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<form className='okr-attributes-form kr-decline-form' noValidate autoComplete='off'>
					<Box className='decline-kr-row user-message-info'>
						{console.log('sourceContributor', sourceContributor)}
						{sourceContributor && sourceContributor?.imagePath ? (
							<Avatar alt={getFullName(sourceContributor)} src={sourceContributor?.imagePath} className='user-img' />
						) : sourceContributor ? (
							<Avatar
								className='user-img'
								style={{
									backgroundColor: getRandomBackgroundColor(sourceContributor?.backGroundColorCode),
									color: getRandomColor(sourceContributor?.colorCode),
								}}
							>
								{getUserName(sourceContributor)}
							</Avatar>
						) : (
							<></>
						)}
						<Box className='user-info'>
							<Typography variant='h4'>{sourceContributor ? getFullName(sourceContributor) : ''}</Typography>
							<Typography variant='body2'>{`${sourceContributor?.designation}`}</Typography>
						</Box>
					</Box>
					{orphanKRData?.assignmentTypeId === Enums.TWO ? (
						<Box className='decline-kr-row'>
							<FormLabel component='legend'>Objective</FormLabel>
							<Typography>{orphanKRData?.objectiveName}</Typography>
						</Box>
					) : (
						<></>
					)}
					<Box className='decline-kr-row'>
						<FormLabel component='legend'>Key Result</FormLabel>
						<Typography>{orphanKRData?.keyDescription}</Typography>
					</Box>
					<Box className='kr-field-row kr-measure-unit'>
						<FormLabel component='legend'>Assigned progress</FormLabel>
						<Box display='flex'>
							<OKRButton
								className={`measure-btn`}
								icon={
									orphanKRData && orphanKRData?.metricName === 'Percentage' ? (
										<PercentageIcon />
									) : orphanKRData && orphanKRData?.metricName === 'Numbers' ? (
										<NumbersIcon />
									) : orphanKRData && orphanKRData?.metricName === 'Currency' ? (
										<CurrencyIcon />
									) : orphanKRData && orphanKRData?.metricName === 'Boolean' ? (
										<BooleanIcon />
									) : orphanKRData && orphanKRData?.metricName === 'NoUnits' ? (
										<NoUnitsIcon />
									) : (
										<></>
									)
								}
								text={orphanKRData?.metricDescription || ''}
								disabled={true}
							/>
							{orphanKRData && (orphanKRData?.metricName === 'NoUnits' || orphanKRData?.metricName === 'Boolean') ? (
								<></>
							) : (
								<Box className='kr-metrics-fileds'>
									<Box className='kr-metrics-fileds-wrap'>
										<Box className='current-value'>
											<FormLabel component='legend'>Current</FormLabel>
											<Box className='currency-icon-wrap'>
												{selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Percentage' ? (
													<PercentageIcon />
												) : selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Numbers' ? (
													<NumbersIcon />
												) : (
													getCurrencyIcon(
														selectedMetricDetail?.selectedCurrencyDetail?.name
															? selectedMetricDetail?.selectedCurrencyDetail.name
															: 'Dollar'
													)
												)}
												<Typography>{orphanKRData?.currentValue}</Typography>
											</Box>
										</Box>

										<Box className='matrics-field-seprator' component='span'>
											{'/'}
										</Box>

										<Box className='target-value'>
											<FormLabel component='legend'>Target</FormLabel>
											<Box className='currency-icon-wrap'>
												{selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Percentage' ? (
													<PercentageIcon />
												) : selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Numbers' ? (
													<NumbersIcon />
												) : (
													getCurrencyIcon(
														selectedMetricDetail?.selectedCurrencyDetail?.name
															? selectedMetricDetail?.selectedCurrencyDetail.name
															: 'Dollar'
													)
												)}
												<Typography>{orphanKRData?.targetValue}</Typography>
											</Box>
										</Box>
									</Box>
								</Box>
							)}
						</Box>
					</Box>
					{/* <Box className='decline-img-section'>
						<AnimatedIcon className='' width='358' type='image/svg+xml' alt='Decline' imagePath={DeclineImage} />
					</Box> */}
					{sourceContributor && sourceContributor?.krAssignerMessage && (
						<Box className='message-trail'>
							<Typography className='message-trail-label'>Message</Typography>
							<List className='message-trail-first-label' component='ul'>
								<ListItem className='first-label-row'>
									<Box className='user-message-info'>
										{sourceContributor?.imagePath ? (
											<Avatar
												alt={getFullName(sourceContributor)}
												src={sourceContributor?.imagePath}
												className='user-img'
											/>
										) : (
											<Avatar
												className='user-img'
												style={{
													backgroundColor: getRandomBackgroundColor(sourceContributor?.backGroundColorCode),
													color: getRandomColor(sourceContributor?.colorCode),
												}}
											>
												{getUserName(sourceContributor)}
											</Avatar>
										)}
										<Box className='user-info'>
											<Typography variant='h4'>{getFullName(sourceContributor)}</Typography>
											<Typography variant='body2'>{`${sourceContributor?.designation}`}</Typography>
											<Typography variant='body2'>{`Received on ${getMonthDate(
												sourceContributor?.createdOnAssigner || new Date()
											)}`}</Typography>
										</Box>
									</Box>
									<Box className='user-message-description'>
										<Typography>{sourceContributor?.krAssignerMessage}</Typography>
									</Box>
								</ListItem>
							</List>
						</Box>
					)}
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value={declineMessage}
							multiline
							rows={2}
							inputRef={callbackRef}
							label='Add Message'
							placeholder='Type your message...'
							InputProps={{ 'aria-label': 'Type your message...', disableUnderline: true }}
							onChange={(event: any) => setDeclineMessage(event?.target?.value)}
							fullWidth
						/>
					</Box>
				</form>
			</Box>
		</Box>
	);
};
