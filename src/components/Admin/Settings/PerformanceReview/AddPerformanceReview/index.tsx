import React, { Fragment, useState } from 'react';
import { Box,Link,Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { GeneralSettings} from './GeneralSettings';
import { PerformanceInputStream } from './PerformanceInputsStream';
import { OKRButton } from '../../../../Common/OKRButton';
import { TemplateIcon } from '../../../../../config/svg/CommonSvgIcon';
import { CompetencyRatingSettings } from './CompetencyRatingSettings';

export const AddPerformanceReview: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='add-perform-review'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn'>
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
				<PerformanceInputStream {...props} />
			</Box>
			<Box className='perform-card perform-input-stream'>
				<Box className='perform-card-head'>
					<Box><Typography>{t('competencySettings')}</Typography><Typography variant='subtitle2'>For Self and Manager Rarting</Typography></Box>
					
					<OKRButton className={'btn-link'} icon={<TemplateIcon/>}  text={t('mngRatingForm')} />
				</Box>
				<CompetencyRatingSettings {...props}/>			
			</Box>
		</Box>
	);
};
