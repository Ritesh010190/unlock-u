import React from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import noRecordFound from '../../../images/search-placeholder.svg';

export const NoSearchRecord: React.FC<any> = (props) => {
	const { selectForm = false, noRecordsTitle = '', noRecordsMessage = '' } = props;
	const { t } = useTranslation();

	return (
		<div className='search-no-record-global'>
			<div className='no-record-message'>
				<h2 className='text-okr-h2 font-bold'>
					{!noRecordsTitle || noRecordsTitle === '' ? (selectForm ? t('noSearch') : t('CommonOOPS')) : noRecordsTitle}
				</h2>
				<p className='text-okr-base'>
					{!noRecordsMessage || noRecordsMessage === ''
						? selectForm
							? t('differentKeyword')
							: t('globalSearchNoRecord')
						: noRecordsMessage}
				</p>
				<AnimatedIcon
					className=''
					width='230'
					type='image/svg+xml'
					alt={t('globalSearchNoRecord')}
					imagePath={noRecordFound}
				/>
			</div>
		</div>
	);
};
