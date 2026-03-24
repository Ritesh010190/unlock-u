import React, { useState } from 'react';
import DOMPurify from 'dompurify';
import { OKRButton } from '../common/GoalsButton';
import NofoundImg from '../assets/images/no-found-conversation.svg';
import { AnimatedIcon } from '../bridges/AnimatedIcon';
import { EditIcon } from '../assets/icons/CommonSvgIcon';
import GlobalSearch from '../bridges/GlobalSearch';
import { getUserName } from '../utils/goalUtils';
import { ImportList } from './ImportList';

export const PeopleSearch: React.FC<any> = (props) => {
	const { t, okrKrSelectionData, setOkrKrSelectionData } = props;
	const [selectedPeople, setSelectedPeople] = useState<any>({});

	const [modalPropsAlert, setModalPropsAlert] = useState({
		open: false,
		data: null,
		message: '',
		type: 0,
		value: '',
		cycleLabel: '',
		cycle: '',
	});

	const fetchMyOkrData = (cycleId: any[], searchString: string, pageSize: number, pageIdx: number) => {
		const payload: any = {
			employeeId: selectedPeople.employeeId,
			cycleId: cycleId,
			search: searchString,
			pageSize: pageSize,
			pageIndex: pageIdx,
		};
		if (!searchString) {
			setOkrKrSelectionData([]);
		}
		if (selectedPeople.employeeId) {
			props.postMyOkrImport(payload);
		}
	};
	const onSelectedUser = (selectedUser: any) => {
		setSelectedPeople(selectedUser[0]);
	};
	const handlePeopleEdit = () => {
		if (Object.keys(okrKrSelectionData).length > 0) {
			setModalPropsAlert({
				...modalPropsAlert,
				open: true,
				message: t('unSavedImportAlert'),
				type: 8,
				value: '',
			});
		} else {
			clearPeopleSearch();
		}
	};
	const clearPeopleSearch = () => {
		setSelectedPeople({});
		setOkrKrSelectionData([]);
	};

	return (
		<div className='drawer-form-fields'>
			{Object.keys(selectedPeople).length > 0 ? (
				<div className='drawer-input-field import-src-people'>
					<div className='searched-people'>
						<div className='user-info'>
							<div className='user-img'>
								{selectedPeople && selectedPeople?.imagePath ? (
									<img
										className='avatar-default rounded-full'
										alt={`${selectedPeople?.firstName} ${selectedPeople?.lastName}`}
										src={selectedPeople?.imagePath}
									/>
								) : (
									<span className='avatar-default rounded-full'>
										{getUserName({
											firstName: selectedPeople?.firstName,
											lastName: selectedPeople?.lastName,
											fullName: selectedPeople?.fullname,
										})}
									</span>
								)}
							</div>
							<div className='user-info-details'>
								<h4>
									{selectedPeople?.firstName} {selectedPeople?.lastName}
								</h4>
								<h6>{selectedPeople?.emailId}</h6>
							</div>
						</div>
						<OKRButton
							handleClick={handlePeopleEdit}
							className='editIcon'
							icon={<EditIcon />}
							title={t('editLabel')}
							tooltipPlacement={'top'}
						/>
					</div>
				</div>
			) : (
				<div className='drawer-input-field '>
					<GlobalSearch
						{...props}
						module={'peopleSearch'}
						customClass={'user-quick-search-type2'}
						placeHolderText={t('srcUser')}
						customId={'import-user-src'}
						fetchCycleUsers={true}
						onSelectedUser={onSelectedUser}
					/>
				</div>
			)}

			{Object.keys(selectedPeople).length > 0 ? (
				<>
					<ImportList
						{...props}
						modalPropsAlert={modalPropsAlert}
						setModalPropsAlert={setModalPropsAlert}
						clearPeopleSearch={clearPeopleSearch}
						t={t}
						fetchMyOkrData={fetchMyOkrData}
						okrKrSelectionData={okrKrSelectionData}
						selectedUserDetail={Object.keys(selectedPeople).length > 0 && selectedPeople}
						setOkrKrSelectionData={setOkrKrSelectionData}
					/>
				</>
			) : (
				<div className='search-no-record-global'>
					{/* First Load Screen*/}
					<div className='no-record-message'>
						<h2>{t('peopleOkrHead')}</h2>
						<span dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(t('peopleOkrDes')) }}></span>
						<AnimatedIcon
							className=''
							width='230'
							type='image/svg+xml'
							alt={t('globalSearchNoRecord')}
							imagePath={NofoundImg}
						/>
					</div>
				</div>
			)}
		</div>
	);
};
