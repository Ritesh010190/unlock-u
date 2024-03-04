import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';

export const CreateCategorySettings: React.FC<any> = (props: any) => {
	const { setGoalFormOpen, setTabSelected, refObject } = props;

	const { t } = useTranslation();

	const handleBackButtonOnClick = () => {
		setGoalFormOpen(false);
		setTabSelected(1);
	};

	return <></>;
};
