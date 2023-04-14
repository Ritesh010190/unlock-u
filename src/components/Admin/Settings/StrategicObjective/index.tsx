import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MissionIcon, VisionIcon } from '../../../../config/svg/MyGoalSvg';
import '../../../../styles/pages/admin/settings/strategicObjective.scss';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { OKRButton } from '../../../Common/OKRButton';
import { PastCycleIcon } from '../../../../config/svg/CommonSvg';

export const StrategicObjectiveSetting: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Typography variant='h4' className='font-weight-normal'>
				{t('strategicObjectiveSetting')}
			</Typography>
			<Box className='so-setting-card full-rectangular-card'>
				<Box className='so-setting-card-top'>
					<Box className='so-mission-create-card'>
						<Box className='so-mv-tile-head'>
							<MissionIcon />
							<Typography>{t('missionLabel')}</Typography>
						</Box>
						<Box className='so-mv-tile-content'>
							<CkEditor {...props} />
						</Box>
					</Box>
					<Box className='so-vision-create-card'>
						<Box className='so-mv-tile-head'>
							<VisionIcon />
							<Typography>{t('visionLabel')}</Typography>
						</Box>
						<Box className='so-mv-tile-content'>
							<CkEditor {...props} />
						</Box>
					</Box>
				</Box>
				<Box className='so-setting-card-btm'>
					<Box className='so-setting-card-btm-left'>
						<OKRButton className='btn-link' text={t('historyLabel')} icon={<PastCycleIcon />} />
					</Box>
					<Box className='so-setting-card-btm-right'>
						<OKRButton className='btn-link' text={t('resetLabel')} />
						<OKRButton className='btn-primary' text={t('saveBtn')} />
					</Box>
				</Box>
			</Box>
		</>
	);
};
