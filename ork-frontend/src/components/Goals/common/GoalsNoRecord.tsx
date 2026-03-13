import React from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import NoDataImg from '../../../images/search-no-colleagues.svg';

export const NoRecord: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const { noRecordMessage, subHead, noImg, noDataImgWidth } = props;

	return (
		<div className='user-no-record'>
			<h2 className='text-okr-h2 font-bold'>{noRecordMessage || t('SearchText1')}</h2>
			<p className='text-okr-base'>{subHead || t('SearchText2')}</p>
			<AnimatedIcon
				className=''
				width={noDataImgWidth || '260'}
				type='image/svg+xml'
				alt='No user'
				imagePath={noImg || NoDataImg}
			/>
		</div>
	);
};
