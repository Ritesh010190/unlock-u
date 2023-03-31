import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography, Button, Tooltip, Link } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SoListing } from './SOListing';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { MainDrawer } from '../Admin/CommonComponent/MainDrawer';
import '../../styles/pages/strategic-objective/strategic-objective.scss';
import { SoCreate } from './SOCreate';
import { BackArrow } from '../../config/svg/GlobalSvg';

export const StrategicObjectives: React.FC<any> = (props: any) => {
	const { handleBackButtonOnClick } = props;
	const { t } = useTranslation();
	const [openSoObjDrawer, setSoObjDrawer] = useState<any>(false);

	const handleDrawerOpen = (event: any) => {
		setSoObjDrawer(true);
	};
	const handleDrawerClose = (event: any, type: string) => {
		setSoObjDrawer(false);
	};
	return (
		<Box className='strategic-obj-wrap'>
			<Box className='so-obj-top pad-container'>
				<Typography variant='body2'>
					<Link id='back-btn' onClick={handleBackButtonOnClick}>
						<BackArrow /> {t('back')}
					</Link>
				</Typography>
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
				<SoListing {...props} />
			</Box>
			<MainDrawer
				open={openSoObjDrawer}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('strategicObjLabel')}
				//loader={ratingFormLoader}
				children={
					<Box className='drawer-inner-content'>
						<SoCreate {...props} />
					</Box>
				}
				saveButtonText={t('Next')}
				rightCloseBtn={false}
				isSaveButtonVisible={true}
				isSaveDraft={true}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
				handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'draft')}
			/>
		</Box>
	);
};
