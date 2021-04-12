import React, { useState } from 'react';
import { Tab, Tabs } from '@material-ui/core';
import { AllOkrsIcon, TeamIcon } from '../../../../config/svg/MyGoalSvg';

export const OkrListingTabs: React.FC<any> = (props) => {
	const [value, setValue] = useState<Number>(0);
	const handleChange = (event: any, newValue: Number) => {
		setValue(newValue);
	};
	return (
		<Tabs className='okr-lists-tabs' value={value} onChange={handleChange} aria-label='OKR Tabs'>
			<Tab icon={<AllOkrsIcon />} label='All' />
			<Tab icon={<TeamIcon />} label='Team OKRs' />
		</Tabs>
	);
};
