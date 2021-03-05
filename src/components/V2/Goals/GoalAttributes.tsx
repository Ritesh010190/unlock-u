import React, { Fragment, useState } from 'react';
import moment from 'moment';
import './style.scss';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { GoalAttributeDetail } from './GoalAttributeDetail';
import AlertDialog from '../../Common/Dialog';
import { formatDate } from '../../../config/utils';

interface GoalAttributeModalProps {
	open: boolean;
	type: String;
	message: String;
	module: String;
	date: any;
}

export const GoalAttributes: React.FC<any> = (props) => {
	const {
		open,
		handleDrawerClose,
		okrMasterData,
		t,
		durationCycleDetail,
		currentCycleEndDate,
		objectiveDetail,
		isGoalAttributeUpdated,
		goalAttrDateError,
		setIsSaveDisabled,
		setGoalsAttribute,
		goalsAttribute,
		setGaolAttrDateError,
		loader,
		goalDetail,
	} = props;
	const [goalAttributeModalProps, setGoalAttributeModalProps] = useState<GoalAttributeModalProps>({
		open: false,
		type: '',
		message: '',
		module: '',
		date: '',
	});

	const handleCloseGoalAttributeModal = (_event: any, type: Number) => {
		if (type === 1) {
			updateDueDate(goalAttributeModalProps.date);
		}
		setGoalAttributeModalProps({ open: false, type: '', message: '', module: '', date: '' });
	};
	const updateGoalDueDate = (date: any, type: Boolean) => {
		if (type) {
			const { okr } = goalDetail;
			const updatedData = okr.myGoalsDetails.find((item: any) => {
				const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
					new Date(formatDate(date) || new Date()),
					'days'
				);
				return datesDifferenceInDays ? item : null;
			});
			if (updatedData) {
				setGoalAttributeModalProps({
					open: true,
					type: '',
					message: t('goalDueDateUpdate'),
					module: '',
					date,
				});
			} else {
				updateDueDate(date);
			}
		} else {
			updateDueDate(date);
			setGoalAttributeModalProps({ open: false, type: '', message: '', module: '', date: '' });
		}
	};
	const updateDueDate = (date: any) => {
		setIsSaveDisabled(false);
		setGaolAttrDateError({});

		const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
			const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
				new Date(formatDate(date) || new Date()),
				'days'
			);
			return {
				...item,
				dueDate: datesDifferenceInDays ? formatDate(date) : item.dueDate,
			};
		});
		setGoalsAttribute({ ...goalsAttribute, endDate: formatDate(date), myGoalsDetails: [...updatedData] });
	};

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Objective Attributes'}
				loader={loader}
				children={
					<GoalAttributeDetail
						okrMasterData={okrMasterData}
						t={t}
						durationCycleDetail={durationCycleDetail}
						currentCycleEndDate={currentCycleEndDate}
						objectiveDetail={objectiveDetail}
						goalAttrDateError={goalAttrDateError}
						setIsSaveDisabled={setIsSaveDisabled}
						setGoalsAttribute={setGoalsAttribute}
						goalsAttribute={goalsAttribute}
						setGaolAttrDateError={setGaolAttrDateError}
						setGoalAttributeModalProps={setGoalAttributeModalProps}
						updateGoalDueDate={updateGoalDueDate}
						{...props}
					/>
				}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				hideDefaultButton={false}
				isSaveButtonDisabled={isGoalAttributeUpdated()}
			/>
			{goalAttributeModalProps.open && (
				<AlertDialog
					module={goalAttributeModalProps.module ? goalAttributeModalProps.module : 'goals'}
					message={goalAttributeModalProps.message}
					handleCloseModal={handleCloseGoalAttributeModal}
					modalOpen={goalAttributeModalProps.open}
				/>
			)}
		</Fragment>
	);
};
