import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SOObjectiveList } from './SOObjectiveList';
import { NoRecord } from '../../Admin/CommonComponent/NoRecord';

export const LinkSO: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Fragment>
			<SOObjectiveList {...props} />
			<NoRecord noRecordMessage={t('linkSoHead')} subHead={t('linkSoSubHead')} />
		</Fragment>
	);
};
