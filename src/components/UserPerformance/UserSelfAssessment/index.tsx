import React from 'react';
import { UserAssessmentHeader } from '../UserAssessmentHeader';
import { UserAssessmentForm } from './UserAssessmentForm';

export const UserSelfAssessment = (props: any) => {
	return (
		<>
			<UserAssessmentHeader {...props} />
			<UserAssessmentForm {...props} />
		</>
	);
};
