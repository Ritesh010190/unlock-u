import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Tab, Tabs, Tooltip, Typography } from '@material-ui/core';
import { GenerateOkrHead } from './GenerateOkrHead';
import { GenerateKrList } from './GenerateKrList';
import noRecordFound from '../../../../images/ChatLoader.svg';
import { CreateOKRIcon } from '../../../../config/svg/MyGoalSvg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';

export const GenerateKr: React.FC<any> = (props) => {
	const {
		advanceSearchData,setAdvanceSearchData
	} = props;
	const { t } = useTranslation();
	const [mainTabSelected, setMainTabSelected] = useState<Number>(0);
	const handleMainTabChange = (event: any, newValue: Number) => {
		setMainTabSelected(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `gen-okr-tabpanel-${index}`,
			'aria-controls': `gen-okr-tabpanel-${index}`,
		};
	}
	return (
		<>
			<Tabs
				className='okr-tabs drawer-tabs'
				value={mainTabSelected}
				onChange={handleMainTabChange}
				aria-label='Copy Tabs'
			>
				<Tab label={t('keyResultTab')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel generate-okr-tabpanel'>
				<Box className='import-okr-tabpanel'>
					<Box className='generate-okr-title'>
						<Box className='okr-title-name'>
							<Tooltip title={t('objectiveName')} arrow>
								<span>
									<CreateOKRIcon />
								</span>
							</Tooltip>
							<Tooltip title={'Full Text'} arrow>
								<Typography variant='h5' className='font-weight-normal'>
									Identify and analyze potential markets for expansion Identify and analyze potential markets for
									expansion Identify and analyze potential markets for expansionIdentify and analyze potential markets
									for expansion...
								</Typography>
							</Tooltip>
						</Box>
					</Box>
					<GenerateOkrHead  type={'kr'} 
				{...props}
				advanceSearchData={advanceSearchData}
				setAdvanceSearchData={setAdvanceSearchData}
			
			/>
					<Box className='generate-okr-list generate-kr-list'>
						<GenerateKrList {...props} />
						<Box className='generate-okr-loader'>
							<AnimatedIcon
								className=''
								width='300'
								type='image/svg+xml'
								alt={t('globalSearchNoRecord')}
								imagePath={noRecordFound}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
