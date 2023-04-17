import React, { useState } from 'react';
import { GenerateOkrHead } from './GenerateOkrHead';
import { GenerateOkrList } from './GenerateOkrList';

export const GenerateOKRs: React.FC<any> = (props) => {
	return (
		<>
			<GenerateOkrHead {...props} />
			<GenerateOkrList {...props} />
		</>
	);
};
