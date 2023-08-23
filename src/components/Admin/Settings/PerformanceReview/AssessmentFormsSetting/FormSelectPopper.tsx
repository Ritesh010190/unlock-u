import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelectForm } from '../../../CommonComponent/MultiSelectForm';
import { getParentTeam } from '../../../../../action/organization';
import { useDispatch } from 'react-redux';
import { ratingFormList } from '../../../../../action/adminSettings';

export const FormSelectPopper: React.FC<any> = (props: any) => {
	const { setLoader, setFormObjectData, formObjectData, setToggleClick } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [isMenuOpen, setIsMenuOpen] = React.useState(false);
	const [reviewFormList, setReviewFormList] = useState<any>(null);
	const [totalUser, setTotalUser] = useState(0);
	const [pageIndex, setPageIndex] = useState<any>(0);
	const [selectedValue, setSelectedValue] = useState<any>([]);

	useEffect(() => {
		if (formObjectData?.ratingFormId) {
			setSelectedValue([
				{
					ratingFormId: formObjectData.ratingFormId,
					ratingFormName: formObjectData.ratingFormName,
					name: formObjectData.ratingFormName,
					label: formObjectData.ratingFormName,
					totalSectionsCount: formObjectData.totalSectionsCount,
					totalQuestionsCount: formObjectData.totalQuestionsCount,
				},
			]);
		}
	}, []);
	const getParentTeamCall = async (data: any) => {
		//setLoader(true);
		const response: any = await dispatch(
			ratingFormList({
				publishType: 1,
				finder: data.finder,
				pageIndex: data.pageIndex,
				sortingText: '',
				order: '',
				pageSize: data.pageSize,
			})
		);

		return response;
		//setLoader(false);
	};
	const setTeamFieldData = (field: string, values: any) => {
		if (values && values.length > 0) {
			let value = values[0];
			let formObjectDataCopy: any = {
				ratingFormId: 0,
				ratingFormName: '',
				performanceRoleLinkedFormSectionRequest: [],
			};
			value.ratingFormSectionResponse.forEach((element: any) => {
				formObjectDataCopy.performanceRoleLinkedFormSectionRequest.push({ ...element, weightagePercentage: 0 });
			});
			formObjectDataCopy.ratingFormId = value.ratingFormId;
			formObjectDataCopy.ratingFormName = value.name;
			formObjectDataCopy.totalSectionsCount = value.totalSectionsCount;
			formObjectDataCopy.totalQuestionsCount = value.totalQuestionsCount;
			setFormObjectData(formObjectDataCopy);
			setSelectedValue(values);
		} else {
			setSelectedValue([]);
			setFormObjectData({ ratingFormId: 0, ratingFormName: '', performanceRoleLinkedFormSectionRequest: [] });
		}
		setToggleClick(false);
	};

	return (
		<>
			<MultiSelectForm
				key={'parentId'}
				id='team-org-dropdown'
				selectedOptions={selectedValue}
				onSelectOption={(value: any) => {
					setTeamFieldData('parentId', value);
				}}
				fieldMap={{
					label: 'teamName',
					value: 'teamId',
					imagePath: 'logoImagePath',
					secondaryText: 'teamHeadName',
					count: 'employeeCount',
				}}
				placeHolder={t('selectForm')}
				isMulti={true}
				isSingleSelection={true}
				getOptions={getParentTeamCall}
				closeMenuOnSelect={true}
				selectClassName={'select-search-dropdown select-search-icon assessment-form-select'}
				selectClassNamePrefix={'react-select'}
				error={''}
				// helperText={
				// 	formError['ParentId'] && (
				// 		<>
				// 			<ErrorIcon />
				// 			{(formError['ParentId'] && formError['ParentId']) || ''}
				// 		</>
				// 	)
				// }
				//disabled={isEditForm === true}
				isMenuOpen={setIsMenuOpen}
				hideLoadMore={true}
			/>
		</>
	);
};
