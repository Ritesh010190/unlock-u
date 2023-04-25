import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import { GenerateOkrHead } from './GenerateOkrHead';
import { GenerateOkrList } from './GenerateOkrList';
import noRecordFound from '../../../../images/ChatLoader.svg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import { useDispatch } from 'react-redux';
import { aiOkrData, generateMoreOkrData, getAiFilter } from '../../../../action/OkrAi';
import { Enums } from '../../../../config/enums';

export const GenerateOKRs: React.FC<any> = (props) => {
	const { mainTabSelected } = props;
	const [advanceSearchData, setAdvanceSearchData] = React.useState<any>({
		department: '',
		designation: '',
		industry: '',
		soDetails: [],
		selectedSo: {},
		userInput: '',
	});
	const [pageNumbers, setPageNumbers] = useState<any[]>([]);
	const pageSize = 5;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [okrListData, setOkrListData] = useState<any[]>([]);
	const [generateDisabled, setGenerateDisabled] = useState<boolean>(false);
	const [isListApiPending, setIsListApiPending] = useState<boolean>(true);
	const [moreOkrApiPending, setMoreOkrApiPending] = useState<string>('');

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
		setIsListApiPending(true);
		let data: any = {
			sectionName: apiData.userInput ? apiData.userInput : '',
			userInput: apiData.userInput ? apiData.userInput : '',
			designation: apiData.designation,
			department: apiData.department,
			industry: apiData.industry,
			so: apiData.so ? apiData.so : '',
			objective: '',
			recommendationType: 1,
			isUserGeneration: apiData.isUserGeneration ? true : false,
		};
		const response: any = await dispatch(aiOkrData(data));
		if (Boolean(response) && response.data.status === 200) {
			setOkrListData(response.data.entity.sectionDatas);
			setPageNumbers(response.data.entity.sectionDatas.map(() => 1));
			setGenerateDisabled(false);
			setIsListApiPending(false);
		} else {
			setIsListApiPending(false);
		}
	};

	const generateOkr = async () => {
		setGenerateDisabled(true);
		let generateOkrData = { ...advanceSearchData, isUserGeneration: true };
		if (advanceSearchData?.selectedSo?.soDetailsId) {
			generateOkrData.so = advanceSearchData.selectedSo.soName;
		}
		getTeamDetailsRecognition(generateOkrData);
	};

	const getMoreOkrData = async (sectionId: any) => {
		setMoreOkrApiPending(sectionId);
		let requestPayload: any = {
			sectionId: sectionId,
		};
		const response: any = await dispatch(generateMoreOkrData(requestPayload));
		if (Boolean(response) && response.data.status === 200) {
			let list: any[] = Object.assign([], okrListData);
			const index = list.findIndex((ele: any) => ele.sectionId === sectionId);
			list[index] = response.data.entity;
			setOkrListData(list);
			setMoreOkrApiPending('');
		} else {
		}
	};

	const handlePageChange = (newPageNumber: number, index: number) => {
		setPageNumbers(pageNumbers.map((pageNumber, i) => (i === index ? newPageNumber : pageNumber)));
	};
	return (
		<>
			<GenerateOkrHead
				{...props}
				advanceSearchData={advanceSearchData}
				setAdvanceSearchData={setAdvanceSearchData}
				generateOkr={generateOkr}
				generateDisabled={generateDisabled}
			/>
			<Box className='generate-okr-list'>
				{!isListApiPending ? (
					<GenerateOkrList
						{...props}
						okrListData={okrListData}
						getMoreOkrData={getMoreOkrData}
						pageNumbers={pageNumbers}
						pageSize={pageSize}
						handlePageChange={handlePageChange}
						moreOkrApiPending={moreOkrApiPending}
					/>
				) : (
					<Box className='generate-okr-loader'>
						<AnimatedIcon
							className=''
							width='300'
							type='image/svg+xml'
							alt={t('globalSearchNoRecord')}
							imagePath={noRecordFound}
						/>
					</Box>
				)}
			</Box>
		</>
	);
};
