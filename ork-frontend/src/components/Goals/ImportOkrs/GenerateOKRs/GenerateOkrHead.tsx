import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NativeCollapse as Collapse, NativeTooltip as Tooltip } from '../../utils/NativeMui';
import { TeamsIcon } from '../../../../config/svg/formElementIcons';
import {
	AddIconSvg,
	DashIcon,
	DepartmentIcon,
	DesignationIcon,
	SearchIcon,
	StrategicObjIcon,
} from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../common/GoalsButton';
import { SODropdown } from './SODropdown';

export const GenerateOkrHead: React.FC<any> = (props) => {
	const { type, advanceSearchData, setAdvanceSearchData, generateOkr, generateDisabled, moreOkrApiPending } = props;
	const { t } = useTranslation();
	const [collapse, setCollapse] = useState<boolean>(true);

	const handleToggle = (e: any) => {
		setCollapse(!collapse);
	};
	const generateOkrClick = (e: any) => {
		setCollapse(false);
		generateOkr();
	};
	const setSoItem = (item: any) => {
		setAdvanceSearchData({
			...advanceSearchData,
			selectedSo: item,
		});
	};
	const updateSearch = (key: string, value: any) => {
		setAdvanceSearchData({
			...advanceSearchData,
			[key]: value,
		});
	};
	const isButtonEnabled = () => {
		if (generateDisabled) {
			return true;
		}
		if (moreOkrApiPending !== '') {
			return true;
		}
		if (
			!advanceSearchData?.industry &&
			!advanceSearchData?.department &&
			!advanceSearchData?.designation &&
			!advanceSearchData?.userInput &&
			!advanceSearchData?.selectedSo?.soName
		) {
			return true;
		}
		return false;
	};
	return (
		<>
			<div className='generate-okr-src-head'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<div className='drawer-form-fields-group'>
						<div className='drawer-input-field'>
							<div className='search-action-field'>
								<div className='src-field' id='src-field-okr' style={{ width: '100%' }}>
									<span style={{ display: 'inline-flex', marginRight: 8 }} className='src-icon'>
										<SearchIcon />
									</span>
									<textarea
										placeholder={t(
											'Add keywords to enhance your results. E.g. Business Planning, Geographical expansion '
										)}
										value={advanceSearchData?.userInput}
										onChange={(e: any) => {
											e.preventDefault();
											updateSearch('userInput', e.target.value);
										}}
										rows={3}
										style={{
											border: 'none',
											outline: 'none',
											width: '100%',
											background: 'transparent',
											resize: 'none',
										}}
									/>
								</div>
							</div>
							<div className='advanced-src'>
								<OKRButton
									className='btn-toggle'
									text={t('Advanced Search')}
									icon={collapse ? <DashIcon /> : <AddIconSvg />}
									handleClick={(e) => handleToggle(e)}
								/>
								<Collapse in={collapse} className='toggle-wrap-field '>
									<div className='drawer-input-field drawer-input-field-col4'>
										{advanceSearchData?.isSoVisible && (
											<div className='field-col2 helperText-bottom'>
												<label id='set-a-duration'>
													<StrategicObjIcon />
													{t('strategicObjLabel')}
												</label>
												<SODropdown
													{...props}
													soDetails={advanceSearchData?.soDetails}
													selectedSo={advanceSearchData.selectedSo}
													setSoItem={setSoItem}
												/>
											</div>
										)}
										<Tooltip arrow title={advanceSearchData?.designation || ''}>
											<div className='field-col2 helperText-bottom'>
												<label>
													<DesignationIcon />
													{t('designationLabel')}
												</label>
												<input
													type='text'
													id='firstName'
													placeholder={t('designationLabel')}
													value={advanceSearchData?.designation}
													name={t('designationLabel')}
													aria-label={t('designationLabel')}
													onChange={(e: any) => {
														e.preventDefault();
														updateSearch('designation', e.target.value);
													}}
													style={{ border: 'none', outline: 'none', width: '100%', background: 'transparent' }}
												/>
											</div>
										</Tooltip>
										<Tooltip arrow title={advanceSearchData?.department || ''}>
											<div className='field-col2 helperText-bottom'>
												<label>
													<DepartmentIcon />
													{t('departmentLabel')}
												</label>
												<input
													type='text'
													id='firstName'
													placeholder={t('departmentLabel')}
													value={advanceSearchData?.department}
													name={t('departmentLabel')}
													aria-label={t('departmentLabel')}
													onChange={(e: any) => {
														e.preventDefault();
														updateSearch('department', e.target.value);
													}}
													style={{ border: 'none', outline: 'none', width: '100%', background: 'transparent' }}
												/>
											</div>
										</Tooltip>
										<Tooltip arrow title={advanceSearchData?.industry || ''}>
											<div className='field-col2 helperText-bottom'>
												<label>
													<TeamsIcon />
													{t('industryLabel')}
												</label>
												<input
													type='text'
													id='firstName'
													placeholder={t('industryLabel')}
													value={advanceSearchData?.industry}
													name={t('industryLabel')}
													aria-label={t('industryLabel')}
													onChange={(e: any) => {
														e.preventDefault();
														updateSearch('industry', e.target.value);
													}}
													style={{ border: 'none', outline: 'none', width: '100%', background: 'transparent' }}
												/>
											</div>
										</Tooltip>
									</div>
								</Collapse>
							</div>
						</div>

						<div className='drawer-input-field generate-okr-action'>
							{/* <OKRButton className={'btn-link'} text={t('cancelBtn')} id='cancel-btn' /> */}
							<OKRButton
								className='btn-primary'
								text={type === 'kr' ? t('generateKRs') : t('generateOKRs')}
								id='generate-btn'
								handleClick={generateOkrClick}
								disabled={isButtonEnabled()}
							/>
						</div>
					</div>
				</form>
			</div>
		</>
	);
};
