import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
export const CreateBulkUserForm: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Fragment>
			{t('uploadMultipleUserLabel')}
		</Fragment>
	);
};
