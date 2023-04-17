import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GenerateOkrHead } from './GenerateOkrHead';
import { GenerateOkrList } from './GenerateOkrList';

export const GenerateOKRs: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<GenerateOkrHead {...props} />
			<GenerateOkrList {...props} />
		</>
	);
};
