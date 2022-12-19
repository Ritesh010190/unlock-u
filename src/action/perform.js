import { getAssessmentTeamAPI, getEmployeeAssessmentAPI, GetMultipleAssessmentAPI, saveRatingFeedbackAPI } from '../services/OkrService';
import {
    GET_ACCESS_TEAM_LIST_FAILED,
    GET_ACCESS_TEAM_LIST_PENDING,
    GET_ACCESS_TEAM_LIST_SUCCESS,
    GET_EMPLOYEE_ACCESSMENT_FAILED,
    GET_EMPLOYEE_ACCESSMENT_PENDING,
    GET_EMPLOYEE_ACCESSMENT_SUCCESS,
    GET_MULTIPLE_ASSESSMENT_FAILED,
    GET_MULTIPLE_ASSESSMENT_PENDING,
    GET_MULTIPLE_ASSESSMENT_SUCCESS,
    RESET_TEAM_ASSESSMENT,
} from './actionTypes';

const getAssessTeamListPending = () => ({
    type: GET_ACCESS_TEAM_LIST_PENDING,
});
const getAssessTeamListCompleted = (payload) => ({
    type: GET_ACCESS_TEAM_LIST_SUCCESS,
    payload,
});
const getAssessTeamListFailed = (error) => ({
    type: GET_ACCESS_TEAM_LIST_FAILED,
    payload: error,
});

export const getTeamAssessmentList = (data) => {
    return (dispatch) => {
        dispatch(getAssessTeamListPending());
        return getAssessmentTeamAPI(data)
            .then((response) => {
                if (response.status === 200) {
                    dispatch(getAssessTeamListCompleted(response.data));
                } else {
                    dispatch(getAssessTeamListFailed('error'));
                }
            })
            .catch((error) => {
                dispatch(getAssessTeamListFailed(error));
            });
    };
};

export const getEmployeeAssessment = (data) => {
    return () => {
        return getEmployeeAssessmentAPI(data);
    };
};

const GetMultipleAssessmentPending = () => ({
    type: GET_MULTIPLE_ASSESSMENT_PENDING,
});
const GetMultipleAssessmentCompleted = (payload) => ({
    type: GET_MULTIPLE_ASSESSMENT_SUCCESS,
    payload,
});
const GetMultipleAssessmentFailed = (error) => ({
    type: GET_MULTIPLE_ASSESSMENT_FAILED,
    payload: error,
});

export const getMultipleAssessment = (data) => {
    return (dispatch) => {
        dispatch(GetMultipleAssessmentPending());
        return GetMultipleAssessmentAPI(data)
            .then((response) => {
                if (response.status === 200) {
                    dispatch(GetMultipleAssessmentCompleted(response.data));
                } else {
                    dispatch(GetMultipleAssessmentFailed('error'));
                }
            })
            .catch((error) => {
                dispatch(GetMultipleAssessmentFailed(error));
            });
    };
};

export const saveRatingFeedback = (data) => {
    return () => {
        return saveRatingFeedbackAPI(data);
    };
};

export const resetTeamAssessmentList = () => {
    return {
        type: RESET_TEAM_ASSESSMENT,
    };
};
