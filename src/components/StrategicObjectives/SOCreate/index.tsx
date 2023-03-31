import React, { Fragment, useEffect, useState } from 'react';
import { Box, Tabs, Tab } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { Attributes } from './Attributes';
import { SearchSO } from './SearchSO';
import { LinkSO } from './LinkSO';

export const SoCreate: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	const [soObjCreateTabSelected, setSoObjCreateTabSelected] = useState<Number>(0);
	const [searchSotabSelected, setSearchSotabSelected] = React.useState<Number>(0);

	const handleTabChange = (event: any, newValue: Number) => {
		setSoObjCreateTabSelected(newValue);
	};
	const a11yProps = (index: number) => {
		return {
			id: `so-obj-create-tabpanel-${index}`,
			'aria-controls': `so-obj-create-tabpanel-${index}`,
		};
	};
	return (
		<Fragment>
			<Tabs
				className='okr-tabs drawer-tabs'
				value={soObjCreateTabSelected}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('attributesLabel')} value={0} {...a11yProps(0)} />
				<Tab label={t('srcLinkOkrs')} value={1} {...a11yProps(1)} />
				<Tab label={t('Linked OKRs')} value={2} {...a11yProps(1)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{soObjCreateTabSelected === 0 && (
						<>
							<Attributes {...props} />
						</>
					)}
					{soObjCreateTabSelected === 1 && (
						<>
							<SearchSO
								{...props}
								setSearchSotabSelected={setSearchSotabSelected}
								searchSotabSelected={searchSotabSelected}
							/>
						</>
					)}
					{soObjCreateTabSelected === 2 && (
						<>
							<LinkSO {...props} />
						</>
					)}
				</form>
			</Box>
		</Fragment>
	);
};
