import React, { useState, useEffect } from 'react';
import { Box, Collapse, IconButton, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import NoDataImg from '../../../../../images/my-goal-bg.svg';
import { AddIconSvg, DeleteIcon, RightArrowIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import {
	addLevelsData,
	deleteLevelsData,
	frameworkList,
	getLevelsByParentAndLevel,
	skillListDataApi,
} from '../../../../../action/adminSettings';
import { useDispatch } from 'react-redux';

export const SkillList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [skillListData, setSkillListData] = useState<any>(null);
	


	// State to manage the expanded section (only one at a time)
	const [expandCategory, setExpandCategory] = useState<number[]>([1, 5]);

	useEffect(() => {
		getSkillkList();
	}, []);

	const getSkillkList = async () => {
		try {
			const response: any = await dispatch(
				skillListDataApi({
					level: 0,
					pageIndex: 1,
					pageSize: 10,
				})
			);
			if (response) {
				if (response && response.data && response.data.status === 200) {
					
					setSkillListData(response.data.entityList || []);
				}
			}
		} catch (e) {
			console.error(e);
		}
	};
	// Toggle function for expanding/collapsing sections
	


	
	
	return (
		<>
			{skillListData && skillListData.length > 0 ? (
				<Box className='skill-framework-list-area'>
					{skillListData.map((item: any) => (
						<>
							<>{item.name} </>
							<>{item.description} </>
							<>{item.recommendedCourse}</>
						</>
					))}
				</Box>
			) : (
				<NoRecord
					noRecordMessage={t('noSkillFrameworkCreatedYet')}
					subHead={t('clickPlusIconToAddFramework')}
					noDataImgWidth={'516'}
					noImg={NoDataImg}
					{...props}
				/>
			)}
		</>
	);
};
