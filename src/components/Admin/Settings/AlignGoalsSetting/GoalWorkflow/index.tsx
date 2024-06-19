import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Box,
	Chip,
	FormControlLabel,
	FormLabel,
	Grow,
	InputAdornment,
	Radio,
	RadioGroup,
	TextField,
} from '@material-ui/core';
import { EmailIcon, NameIcon, ReportingToIcon } from '../../../../../config/svg/formElementIcons';
import { SearchIcon } from '../../../../../config/svg/CommonSvgIcon';
import { ReversalStageDropdown } from './ReversalStageDropdown';
import { OKRButton } from '../../../../Common/OKRButton';
import { GoalFormIcon } from '../../../../../config/svg/MyGoalSvg';
import { useDispatch, useSelector } from 'react-redux';
import { Enums } from '../../../../../config/enums';
import {
	getGoalCycleSelectorApi,
	getPerformanceGoalList,
	savePerformanceWorkflow,
	savePerformanceWorkflowCurrentStage,
} from '../../../../../action/adminSettings';
import { NoSearchRecord } from '../../../CommonComponent/NoSearchRecord';
import { MultiSelect } from '../../../CommonComponent/MultiSelect';
import { EmployeeSearch } from '../../../../Recognize/RecognizePost/EmployeeSearch';
import { recognitionSearch, searchEmployee } from '../../../../../action/search';
import { globalSearchAPI } from '../../../../../services/GlobalSearchService';
import { useSnackbar } from 'notistack';

export const GoalWorkflow: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [radioButtonDefaultValue, setRadioButtonDefaultValue] = useState<any>('1');
	const [allEmpChecked, setAllEmployeeChecked] = useState<any>(false);
	const { goalUserCycle } = useSelector((state: any) => state?.adminSettingReducer);
	const [performanceGoalsList, setPerformanceGoalsList] = useState<any>({});
	const [selectedCycle, setSelectedCycle] = useState<any>([]);
	const [cycleList, setCycleList] = useState<any>([]);
	const [formData, setFormData] = useState<any>({ selectedCycle: [], userData: [] });
	const dispatch = useDispatch();
	const [formErrors, setFormErrors] = useState<any>({});
	const { enqueueSnackbar } = useSnackbar();

	useEffect(() => {
		if (!goalUserCycle || goalUserCycle.length === 0) {
			dispatch(getGoalCycleSelectorApi());
		} else {
			let cycles = goalUserCycle.map((item: any) => {
				return { ...item, label: item.name, id: item.performanceGoalCycleId };
			});
			setCycleList(cycles);
		}
	}, [goalUserCycle]);

	const handleRadioButtonChange = (e: any) => {
		const { target } = e;
		setRadioButtonDefaultValue(target.value);
		setFormData({ ...formData, type: target.value });
		setAllEmployeeChecked(target.checked && target.value === '1' ? false : true);
	};
	const onSelectUser = (data: any) => {
		console.log('data', data);
		if (data && data.length < 2) {
			if (data.length > 0) {
				fetchUserStatus(data);
			} else {
				setFormData({ ...formData, status: {}, userData: data });
			}
		} else {
			setFormData({ ...formData, userData: data[1] });
			fetchUserStatus([data[1]]);
		}
		//setIsFormEdited(true);
	};
	const fetchUserStatus = async (userId: any[]) => {
		if (formData?.selectedCycle?.id) {
			let requestParam: any = `performanceGoalCycleId=${formData.selectedCycle.id}&employeeId=${userId[0].employeeId}`;
			let response: any = await dispatch(savePerformanceWorkflowCurrentStage(requestParam));
			if (response) {
				if (response?.data && response?.data?.status === 200) {
					const { messageList, isSuccess, entity } = response.data;
					if (isSuccess) {
						setFormData({ ...formData, userData: userId, status: entity });
					}
				} else {
					setFormData({ ...formData, userData: userId });
					const { messageList } = response.data;
					const keys = Object.keys(messageList);
					const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
					enqueueSnackbar(messages || 'Error occurred while adding performance review', {
						variant: 'error',
						autoHideDuration: 3000,
					});
				}
			}
		}
	};
	const searchCustomEmployee = (searchStr: string, page: number, pageSize: number) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};

	const saveForm = async () => {
		let goalData: any = {
			employeeId: formData.userData[0].employeeId,
			performanceGoalCycleId: formData.selectedCycle.id,
			status: formData.selectedSatus?.status,
		};
		let response: any = await dispatch(savePerformanceWorkflow(goalData));
		if (response) {
			if (response?.data && response?.data?.status === 200) {
				const { messageList, isSuccess, entity } = response.data;
				if (isSuccess) {
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					setFormData({ selectedCycle: [], userData: [] });
					setSelectedCycle([]);
					enqueueSnackbar(messages && messages.length > 0 ? messages : `Form Saved Successfully`, {
						variant: 'success',
						autoHideDuration: 3000,
					});
				} else {
					const keys = Object.keys(messageList);
					const messages = keys.map((item) => messageList[item]);
					enqueueSnackbar(messages || 'Error occurred while saving form', {
						variant: 'error',
						autoHideDuration: 3000,
					});
				}
			} else {
				const { messageList } = response.data;
				const keys = Object.keys(messageList);
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || 'Error occurred while adding performance review', {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
		}
	};
	return (
		<Box className='goal-workflow-settings-area'>
			<Box className='full-rectangular-card'>
				<Box className='goal-workflow-type'>
					<Box className='settings-fields settings-fields-col3'>
						<Box className='settings-fields-col'>
							<FormLabel component='legend'>{t('selectCycle')}</FormLabel>
							<MultiSelect
								key={'performanceGoalFormDropdown'}
								id='performance-goal-form-dropdown'
								selectedOptions={selectedCycle}
								optionsList={cycleList}
								onSelectOption={(value: any) => {
									setSelectedCycle(value);
									setFormData({ ...formData, selectedCycle: value });
								}}
								customFilter={() => {}}
								placeHolder={t('goalFormPlaceholder')}
								noOptionsMessage={<NoSearchRecord />}
								showNoOptions={!cycleList || cycleList.length === 0}
								fetchAsyncData={true}
								isSingleSelection={false}
								performSearch={() => {}}
								closeMenuOnSelect={true}
								labelTemplate={'onlyLabel'}
								selectClassName={`dropdown-default-wrapper`}
								selectClassNamePrefix={'dropdown-default'}
								disableSearch={true}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='goal-workflow-radio-box'>
					<RadioGroup
						row
						aria-label='workflowEmployee'
						name='workflowEmployee'
						value={`${radioButtonDefaultValue}`}
						onChange={(e) => handleRadioButtonChange(e)}
					>
						<FormControlLabel value={'1'} control={<Radio />} label={t('AllTabLabel')} />
						<FormControlLabel value={'2'} control={<Radio />} label={t('employeeLabel')} />
					</RadioGroup>
				</Box>
				{((formData.status && formData.status.statusName) || allEmpChecked === true) && (
					<>
						<Box className='settings-fields'>
							<Box className='settings-fields-col current-stage-col'>
								<FormLabel component='legend'>
									<GoalFormIcon />
									{t('currentGoalStatus')}
								</FormLabel>
								<Box className='goal-stage-status'>
									<Chip className='lagging-chip' label={formData?.status?.statusName} />
								</Box>
							</Box>
						</Box>
						<Box className='settings-fields'>
							<Box className='settings-fields-col'>
								<FormLabel component='legend'>
									<GoalFormIcon />
									{t('revertGoalStatus')}
								</FormLabel>
								<ReversalStageDropdown
									statusValue={formData.status}
									handleChange={(item: any) => {
										setFormData({ ...formData, selectedSatus: item });
									}}
								/>
							</Box>
						</Box>
					</>
				)}
				{
					<>
						<Box className='settings-fields settings-fields-col3'>
							<Box className='settings-fields-col'>
								<Box className='goal-workflow-search'>
									{/*<TextField
									className='search-text-field'
									id='user-src-field'
									placeholder={t('searchText')}
									fullWidth
									InputProps={{
										startAdornment: (
											<InputAdornment position='start'>
												<SearchIcon />
											</InputAdornment>
										),
									}}
								/>*/}
									<EmployeeSearch
										{...props}
										searchCustomEmployee={searchCustomEmployee}
										selectedUser={formData.userData}
										setSelectedUser={onSelectUser}
										formErrors={formErrors}
										setFormErrors={setFormErrors}
										//onInputFocus={onInputFocus}
										onInputFocus={() => {}}
										focussed={false}
										isMulti={false}
										//disabled={props.selectedUser && (props.selectedUser.employeeId || props.selectedUser.teamId) ? true : false}
									/>
								</Box>
							</Box>
						</Box>
						<Box className='settings-fields settings-fields-col3'>
							<Box className='settings-fields-col'>
								<TextField
									fullWidth
									id='firstName'
									className='field-col2'
									label={
										<Fragment>
											<NameIcon />
											{t('nameLabel')}
										</Fragment>
									}
									disabled={true}
									value={formData.userData.length > 0 ? formData.userData[0].label : ''}
									name={t('nameLabel')}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{ 'aria-label': t('nameLabel'), disableUnderline: true }}
								/>
							</Box>
							<Box className='settings-fields-col'>
								<TextField
									fullWidth
									id='emailAddress'
									className='field-col2'
									label={
										<Fragment>
											<EmailIcon />
											{t('emailAddressLabel')}
										</Fragment>
									}
									disabled={true}
									value={formData.userData.length > 0 ? formData.userData[0].emailId : ''}
									name={t('emailAddressLabel')}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{
										'aria-label': t('emailAddressPlaceholder'),
										disableUnderline: true,
									}}
								/>
							</Box>
							<Box className='settings-fields-col'>
								<TextField
									fullWidth
									id='reportingManager'
									className='field-col2'
									label={
										<Fragment>
											<ReportingToIcon />
											{t('reportingManager')}
										</Fragment>
									}
									disabled={true}
									value={formData.userData.length > 0 ? formData.userData[0].emailId : ''}
									name={t('reportingManager')}
									InputLabelProps={{
										shrink: true,
									}}
									InputProps={{ 'aria-label': t('reportingManager'), disableUnderline: true }}
								/>
							</Box>
						</Box>
					</>
				}
			</Box>
			<Box className='goal-settings-actions'>
				<OKRButton className='btn-link' id='cancel-btn' text={t('cancelBtn')} />
				<OKRButton className='btn-primary' id='save-btn' text={t('saveBtn')} handleClick={saveForm} />
			</Box>
		</Box>
	);
};
