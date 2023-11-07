import React, { useState, useEffect, useRef } from 'react';
import { UserAssessmentHeader } from '../UserAssessmentHeader';
import { useTranslation } from 'react-i18next';
import { Enums } from '../../../config/enums';
import { TeamAssessmentHeader } from '../TeamAssessmentHeader';
import { Box, Typography, Button, Avatar } from '@material-ui/core';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { getUserDetails } from '../../../config/utils';

export const TeamAssessmentDetail = (props: any) => {
	const { performanceCycle, handleOneOnOneClick, employeeId, fromTeamAssessment, backClicked } = props;
	const { t } = useTranslation();
	const userDetails = getUserDetails();

	const ref = useRef<any>(null);
	const ref1 = useRef<any>(null);
	const ref2 = useRef<any>(null);

	return (
		<>
			<Box className='page-sub-head no-pad-bottom'>
				<Box className='back-to-main'>
					<Typography variant='body2'>
						<Button id='back-btn'>
							<BackArrow /> {t('back')}
						</Button>
					</Typography>
				</Box>
				<Box className='user-info'>
					<Box className='user-img'>
						<Avatar className='avatar-default' key={`user-icon-`} src={''}>
							DF
						</Avatar>
					</Box>

					<Box className='user-info-details'>
						<Typography>User Name</Typography>
					</Box>
				</Box>
			</Box>
			<TeamAssessmentHeader
				handleOneOnOneClick={handleOneOnOneClick}
				performanceCycle={performanceCycle}
				fromTeamAssessment={fromTeamAssessment || false}
				ref1={ref1}
				ref2={ref2}
				employeeId={employeeId || Enums.ZERO}
				userDetails={userDetails}
				backClicked={backClicked}
			/>
			<div ref={ref}>
				{/* <UserAssessmentForm
					callingFrom={'MyAssessment'}
					isViewMode={fullAssessmentFormDetails?.status === Enums.TWO}
					performanceCycle={performanceCycle}
					questionTypeMasterData={questionTypeMasterData}
					assessmentFormDetails={assessmentFormDetails}
					defaultAssessmentFormDetails={selfAssessmentResponse?.performanceRoleLinkedFormSection}
					handleClearAssessmentForm={handleClearAssessmentForm}
					handleSaveAsDraftAssessmentForm={handleSaveAsDraftAssessmentForm}
					handleSubmitAssessmentForm={handleSubmitAssessmentForm}
					handleChangeQuestionComment={handleChangeQuestionComment}
					handleChangeShortQuestionValue={handleChangeShortQuestionValue}
					handleChangeStarQuestionValue={handleChangeStarQuestionValue}
					handleChangeStarQuestionHoverValue={handleChangeStarQuestionHoverValue}
					handleChangeScaleQuestionValue={handleChangeScaleQuestionValue}
					handleChangeMultiChoiceQuestionValue={handleChangeMultiChoiceQuestionValue}
					handleCommentsToggle={handleCommentsToggle}
					loader={loader}
					isFormEdited={isFormEdited}
				/> */}
			</div>
		</>
	);
};
