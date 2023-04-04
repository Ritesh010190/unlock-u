import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography, Button, Tooltip, Link } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SoListing } from './SOListing';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { MainDrawer } from '../Admin/CommonComponent/MainDrawer';
import '../../styles/pages/strategic-objective/strategic-objective.scss';
import { SoCreate } from './SOCreate';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { MissionIcon, VisionIcon } from '../../config/svg/MyGoalSvg';

export const StrategicObjectives: React.FC<any> = (props: any) => {
	const { handleBackButtonOnClick } = props;
	const { t } = useTranslation();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 60);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 240);
	const staticFormDetails = {
		timeFrameStartDate: '',
		timeFrameEndDate: '',
		strategicObjectiveName: '',
		finance: false,
		customer: false,
		internalProcess: false,
		learningGrowth: false,
		leadership: false,
		culture: false,
	};

	const [soDetailsDrawer, setSODetailsDrawer] = useState<any>({ open: false, type: '' });
	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [soAttributeDetails, setSOAttributeDetails] = useState<any>({ ...staticFormDetails });

	const handleDrawerOpen = (event: any) => {
		setSODetailsDrawer({ open: true, type: 'Add' });
	};
	const handleDrawerClose = (event: any, actionType: string) => {
		console.log('handleDrawerClose ===> ', actionType);
		setSODetailsDrawer({ open: false, type: '' });
	};
	const handleTimeFrameSelection = (range: any, start: any, end: any) => {
		console.log('handleTimeFrameSelection ===> ', range, start, end);
		range && setSelectedDateRange(range);
		if (start && end) {
			setSOAttributeDetails({ ...soAttributeDetails, timeFrameStartDate: start, timeFrameEndDate: end });
		}
	};
	const handleSONameChange = (event: any) => {
		try {
			const { name, value } = event.target;
			setSOAttributeDetails({ ...soAttributeDetails, [name]: value });
		} catch (error) {
			console.error(error);
		}
	};
	const handlePerspectiveOfSOChange = (event: any) => {
		try {
			const { name, checked } = event.target;
			setSOAttributeDetails({ ...soAttributeDetails, [name]: checked });
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<Box className='strategic-obj-wrap'>
			<Box className='back-to-main pad-container'>
				<Typography variant='body2'>
					<Link id='back-btn' onClick={handleBackButtonOnClick}>
						<BackArrow /> {t('back')}
					</Link>
					{t('watchingOrgStrategicObj')}
				</Typography>
			</Box>
			<Box className='so-mv-area pad-container'>
				<Box className='so-mv-tile'>
					<Box className='so-mv-tile-head'>
						<Box className='so-mv-icon'>
							<MissionIcon />
						</Box>
						<Typography>{t('missionLabel')}</Typography>
					</Box>
					<Box className='so-mv-tile-content'>
						<Typography>
							Our mission is to extend organizational capability and capacity to deliver transformational learning.
						</Typography>
					</Box>
				</Box>
				<Box className='so-mv-tile'>
					<Box className='so-mv-tile-head'>
						<Box className='so-mv-icon'>
							<VisionIcon />
						</Box>
						<Typography>{t('visionLabel')}</Typography>
					</Box>
					<Box className='so-mv-tile-content'>
						<Typography>
							We were founded on the belief that style shouldn’t break the bank. Our goal is to change the way you think
							about fashion by delivering premium designs at radically fair prices.
						</Typography>
					</Box>
				</Box>
			</Box>
			<Box className='so-obj-list-head okr-listing-head pad-container'>
				<Box className='okr-listing-head-left'>
					<Typography className='sort-obj-title' variant='h2'>
						{t('strategicObjLabel')}
					</Typography>
				</Box>
				<Box className='okr-listing-head-right'>
					<Tooltip title={`${t('createStrategicObjLabel')}`} arrow>
						<Button className={'add-btn'} id='so-create-okr-btn' onClick={handleDrawerOpen}>
							<AddIconSvg />
						</Button>
					</Tooltip>
				</Box>
			</Box>
			<Box className='so-obj-listing pad-container'>
				<SoListing />
			</Box>
			{soDetailsDrawer && soDetailsDrawer.open ? (
				<MainDrawer
					open={soDetailsDrawer?.open || false}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('strategicObjLabel')}
					//loader={ratingFormLoader}
					children={
						<Box className='drawer-inner-content'>
							<SoCreate
								soDetailsDrawer={soDetailsDrawer}
								startDateValue={startDateValue}
								maxDateValue={maxDateValue}
								selectedDateRange={selectedDateRange}
								setSelectedDateRange={setSelectedDateRange}
								soAttributeDetails={soAttributeDetails}
								handleTimeFrameSelection={handleTimeFrameSelection}
								handleSONameChange={handleSONameChange}
								handlePerspectiveOfSOChange={handlePerspectiveOfSOChange}
							/>
						</Box>
					}
					rightCloseBtn={false}
					isSaveButtonVisible={true}
					saveButtonText={'Next' || t('saveBtn')}
					isSaveDraft={true}
					isDraftButtonDisabled={false}
					draftButtonText={'Save as Draft'}
					isShowSeparator={true}
					separatorContent={'or'}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
					handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'draft')}
				/>
			) : (
				<></>
			)}
		</Box>
	);
};
