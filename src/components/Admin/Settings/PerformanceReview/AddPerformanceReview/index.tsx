import React, { Fragment, useState } from 'react';
import { Box, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { GeneralSettings } from './GeneralSettings';
import { PerformanceInputStream } from './PerformanceInputsStream';
import { OKRButton } from '../../../../Common/OKRButton';
import { InformationIcon, TemplateIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CompetencyRatingSettings } from './CompetencyRatingSettings';
import { DeleteIcon, DraftIcon } from '../../../../../config/svg/CommonSvg';
import { InformationMessage } from '../../../CommonComponent/InformationMessage';

export const AddPerformanceReview: React.FC<any> = (props: any) => {
	console.log('AddPerformanceReview ===> ', props);
	const { setSettingDropdownSelected } = props;
	const { t } = useTranslation();

	const handleBackButtonClick = () => {
		setSettingDropdownSelected(false);
	};

	return (
		<Box className='add-perform-review'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn' onClick={handleBackButtonClick}>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2'>{t('addPerformReview')}</Typography>
				</Box>
			</Box>
			<Box className='perform-card'>
				<Box className='perform-card-head'>
					<Typography>{t('generalSettings')}</Typography>
				</Box>
				<GeneralSettings {...props} />
			</Box>
			<Box className='perform-card perform-input-stream'>
				<Box className='perform-card-head'>
					<Typography>{t('performanceInputsStream')}</Typography>
				</Box>
				<InformationMessage messageText={t('totalPerformance')} icon={true} />
				<PerformanceInputStream {...props} />
			</Box>
			<Box className='perform-card perform-input-stream'>
				<Box className='perform-card-head'>
					<Box>
						<Typography>{t('competencySettings')}</Typography>
						<Typography variant='subtitle2'>{t('competencyDes')}</Typography>
					</Box>

					<OKRButton className={'btn-link'} icon={<TemplateIcon />} text={t('mngRatingForm')} />
				</Box>
				<CompetencyRatingSettings {...props} />
			</Box>
			<Box className='add-perform-action'>
				<OKRButton icon={<DeleteIcon />} className={'btn-link'} id={'btn-delete'} text={t('delete')} />
				<Box>
					<OKRButton icon={<DraftIcon />} className={'btn-link'} id={'btn-save-draft'} text={'Save Draft'} />
					<OKRButton className={'btn-primary'} id={'btn-publish'} text={t('publishLabel')} />
				</Box>
			</Box>
		</Box>
	);
};
