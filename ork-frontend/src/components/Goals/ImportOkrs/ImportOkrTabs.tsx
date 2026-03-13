import React from 'react';
import PropTypes from 'prop-types';
import { NativeTabs as Tabs, NativeTab as Tab } from '../utils/NativeMui';
import { ImportMyOkrsIcon, SearchPeopleIcon, OkrLibraryIcon } from '../../../config/svg/MyGoalSvg';
import { GenerateOKRIcon } from '../../../config/svg/CommonSvg';

export const ImportOkrTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`import-okr-tab-${index}`}
			aria-labelledby={value === index ? `import-okr-tab-${index}` : undefined}
			{...other}
		>
			{value === index && <div>{children}</div>}
		</div>
	);
};

ImportOkrTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `import-okr-tabpanel-${index}`,
		'aria-controls': `import-okr-tabpanel-${index}`,
	};
}

export const ImportOkrTabs: React.FC<any> = (props) => {
	const { t, handleTabChange = {}, tabSelected = 2 } = props;
	return (
		<Tabs className='okr-oval-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Import OKR Tabs'>
			<Tab icon={<ImportMyOkrsIcon />} label={t('myOkrsLabel')} value={0} {...a11yProps(0)} />
			<Tab icon={<SearchPeopleIcon />} label={t('peopleSearchLevel')} value={1} {...a11yProps(1)} />
			<Tab icon={<OkrLibraryIcon />} label={t('okrLibraryLevel')} value={2} {...a11yProps(2)} />
		</Tabs>
	);
};
