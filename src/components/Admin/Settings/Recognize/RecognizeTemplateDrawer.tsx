import React, { Fragment, useState } from 'react';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddBadgeForm } from './AddBadgeForm';

export const RecognizeTemplateDrawer: React.FC<any> = (props: any) => {
	const { showImageEditor } = props;
	const { t } = useTranslation();
	const [recognizeTabSelected, setRecognizeTabSelected] = useState<any>({ activeTab: 0 });
	const handleTabChange = (event: any, newValue: Number) => {
		setRecognizeTabSelected({ activeTab: newValue });
	};
	function a11yProps(index: number) {
		return {
			id: `recognize-badges-tabpanel-${index}`,
			'aria-controls': `recognize-badges-tabpanel-${index}`,
		};
	}

	return (
		<Fragment>
			<>
				<Tabs
					className='okr-tabs drawer-tabs'
					value={recognizeTabSelected?.activeTab || 0}
					onChange={handleTabChange}
					aria-label='Admin Tabs'
				>
					<Tab label={t('addBadge')} value={0} {...a11yProps(0)} />
				</Tabs>
				<Box className='drawer-tabs-panel'>
					{recognizeTabSelected?.activeTab === 0 && (
						<>
							<AddBadgeForm {...props} showImageEditor={showImageEditor}/>
						</>
					)}
				</Box>
			</>
		</Fragment>
	);
};
