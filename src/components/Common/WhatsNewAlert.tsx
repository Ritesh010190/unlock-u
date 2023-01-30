import React, { useEffect, useState } from 'react';
import { Box, IconButton, Modal, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

import { OKRButton } from './OKRButton';
import { LinkDeleteIcon } from '../../config/svg/CommonSvg';
import { WhatsNewPopupIcon } from '../../config/svg/GlobalSvg';
import { useDispatch, useSelector } from 'react-redux';
import { getUserVersion, updateGetUserVersion } from '../../action/common';
import { useLocation } from 'react-router-dom';

export const WhatsNewAlert: React.FC<any> = (props) => {
	const location = useLocation();
	const { userVersion } = useSelector((state: any) => state?.commonReducer);
	const dispatch = useDispatch();
	const { t } = useTranslation();
	const [showWhatsNew, setShowWhatsNew] = useState<boolean>(false);
	useEffect(() => {
		if (handleWhatIsNewPopupCondition()) {
			dispatch(getUserVersion());
		}
		// userVersion?.isVersionVisible &&
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [location]);

	useEffect(() => {
		if (userVersion?.isVersionVisible) {
			setShowWhatsNew(true);
		}
	}, [userVersion]);

	const handleWhatIsNewPopupCondition = () => {
		if (
			!window?.location?.href?.includes('/logout') &&
			!window?.location?.href?.includes('/500') &&
			!window?.location?.href?.includes('/unauthorized') &&
			!window?.location?.href?.includes('/under-maintenance') &&
			!window?.location?.href?.includes('/free-trial') &&
			!window?.location?.href?.includes('/secretlogin') &&
			!window?.location?.href?.includes('/custom-login') &&
			!window?.location?.href?.includes('/privacy-policy') &&
			!window?.location?.href?.includes('/reset-password')
		) {
			return true;
		}
		return false;
	};

	const handleUpdateVersionUpdate = async (showTooltip: boolean) => {
		if (!showTooltip) {
			window.open(process.env.REACT_APP_WHATS_NEW, '_blank');
		}
		setShowWhatsNew(false);
		const requestParam = `versionId=${userVersion.versionId}&isRead=${showTooltip}`;
		dispatch(updateGetUserVersion(requestParam, showTooltip));
	};

	return (
		<Modal
			aria-labelledby='simple-modal-title'
			aria-describedby='simple-modal-description'
			open={showWhatsNew}
			className='whats-new-popup'
		>
			<Box className={'whats-new-popup-wrap'}>
				<Box className='popup-inner'>
					<IconButton className='close' onClick={() => handleUpdateVersionUpdate(true)}>
						<LinkDeleteIcon />
					</IconButton>
					<Box className='popup-img'>
						<WhatsNewPopupIcon />
					</Box>
					<Box className='popup-des'>
						<Typography variant='body1'>{t('whatsNewText')}</Typography>
						<OKRButton
							className='button-white-bg'
							text={t('checkItOut')}
							handleClick={() => handleUpdateVersionUpdate(false)}
						/>
					</Box>
				</Box>
			</Box>
		</Modal>
	);
};
