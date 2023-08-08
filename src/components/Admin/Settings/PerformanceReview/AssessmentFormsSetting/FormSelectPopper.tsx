import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelectForm } from '../../../CommonComponent/MultiSelectForm';
import { getParentTeam } from '../../../../../action/organization';
import { useDispatch } from 'react-redux';

export const FormSelectPopper: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [isMenuOpen, setIsMenuOpen] = React.useState(false);
	const [teamFormData, setTeamFormData] = useState<any>({ parentId: 0 });

	const getParentTeamCall = async (data: any) => {
		return await dispatch(getParentTeam(data));
	};
	const setTeamFieldData = (field: string, value: any) => {
		setTeamFormData({ ...teamFormData, [field]: value });
	};

	return (
		<>
			<MultiSelectForm
				key={'parentId'}
				id='team-org-dropdown'
				selectedOptions={teamFormData.parentId}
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
