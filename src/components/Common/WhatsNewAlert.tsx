import React from 'react';
import { Box, IconButton,  Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

import { OKRButton } from './OKRButton';
import { LinkDeleteIcon } from '../../config/svg/CommonSvg';
import { WhatsNewIcon } from '../../config/svg/GlobalSvg';

export const WhatsNewAlert: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className={'new-release-popup'}>
			<Box className='popup-inner'>
				{/* <IconButton className='close'>
					<LinkDeleteIcon />
				</IconButton>

				<Box className='popup-img'>
					<WhatsNewIcon />
				</Box>
				<Box className='popup-des'>
					<Typography variant='body1'>{t('whatsNewText')}</Typography>
					<OKRButton className='button-white-bg' text={t('checkItOut')} />
				</Box> */}
			</Box>
		</Box>
	);
};
