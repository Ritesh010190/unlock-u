import React, { useState } from 'react';
import { SOObjectiveList } from './SOObjectiveList';

export const SearchSOMyOkr: React.FC<any> = (props) => {
	return (
		<>
			<SOObjectiveList {...props} />
		</>
	);
};
