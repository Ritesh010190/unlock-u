import React, { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserAssessmentHeader } from '../UserAssessmentHeader';

export const UserSelfAssessment = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<UserAssessmentHeader {...props} />
		</>
	);
};
