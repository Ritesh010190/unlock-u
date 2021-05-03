import React from 'react';
import { getLocalStorageItem } from '../../services/StorageService';
import Feedback from '../Feedback';

export default function AlignmentMenu(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	const { okr, handleDeleteObjective, openAddKeyResult, alignResult, resetFeedback } = props;
	return (
		<div className='feedback-menu'>
			<Feedback
				type='okr'
				objId={okr.goalObjectiveId}
				objective={okr}
				{...props}
				currentUser={currentUser}
				userDetail={userDetail}
				handleDeleteObjective={handleDeleteObjective}
				openAddKeyResult={openAddKeyResult}
				isLocked={alignResult.isLocked}
				resetFeedback={resetFeedback}
			/>
		</div>
	);
}
