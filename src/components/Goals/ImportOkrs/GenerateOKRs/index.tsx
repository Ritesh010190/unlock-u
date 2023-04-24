import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { GenerateOkrHead } from './GenerateOkrHead';
import { GenerateOkrList } from './GenerateOkrList';
import noRecordFound from '../../../../images/ChatLoader.svg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import { useDispatch } from 'react-redux';
import { aiOkrData, getAiFilter } from '../../../../action/OkrAi';
import { Enums } from '../../../../config/enums';

export const GenerateOKRs: React.FC<any> = (props) => {
	const { mainTabSelected } = props;
	const [advanceSearchData, setAdvanceSearchData] = React.useState<any>({
		department: '',
		designation: '',
		industry: '',
		soDetails: [],
		selectedSo: {},
	});
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [okrListData, setOkrListData] = useState<any[]>([]);


	useEffect(() => {
		loadSearchCriteria();
	}, [mainTabSelected]);

	const loadSearchCriteria = async () => {
		let response: any = await dispatch(getAiFilter(''));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			let selectedSo: any[] = response.data.entity.soDetails.filter((item: any) => item.isSelected);
			setAdvanceSearchData({
				...response.data.entity,
				selectedSo: selectedSo.length > 0 ? selectedSo[0] : {},
			});
			getTeamDetailsRecognition(response.data.entity);
		}
	};
	
	const getTeamDetailsRecognition = async (apiData: any) => {
		let data: any = {
			
				sectionName: '',
				userInput: '',
				designation: apiData.designation,
				department: apiData.department,
				industry: apiData.industry,
				so: '',
				objective: '',
				recommendationType: 1,
				isUserGeneration: apiData.isUserGeneration ? true : false
			
		};
		const response: any = await dispatch(aiOkrData(data));
		if (Boolean(response) && response.data.status === 200) {
			setOkrListData(response.data.entity.sectionDatas)
		} else {
			
		}
	};

	return (
		<>
			<GenerateOkrHead {...props} advanceSearchData={advanceSearchData} setAdvanceSearchData={setAdvanceSearchData} />
			<Box className='generate-okr-list'>
				<GenerateOkrList {...props} okrListData={okrListData}/>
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
		</>
	);
};
