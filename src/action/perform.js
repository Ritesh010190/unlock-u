import { getAssessmentTeamAPI, getEmployeeAssessmentAPI } from '../services/OkrService';
import {
    GET_ACCESS_TEAM_LIST_FAILED, GET_ACCESS_TEAM_LIST_PENDING, GET_ACCESS_TEAM_LIST_SUCCESS, GET_EMPLOYEE_ASSESSMENT_PENDING, 
    GET_EMPLOYEE_ASSESSMENT_SUCCESS, GET_EMPLOYEE_ASSESSMENT_FAILED,
} from './actionTypes';

const getAssessTeamListPending = () => ({
    type: GET_ACCESS_TEAM_LIST_PENDING
});
const getAssessTeamListCompleted = (payload) => ({
    type: GET_ACCESS_TEAM_LIST_SUCCESS,
    payload,
});
const getAssessTeamListFailed = (error) => ({
    type: GET_ACCESS_TEAM_LIST_FAILED,
    payload: error,
});

const getEmployeeAssesmentPending = () => ({
    type: GET_EMPLOYEE_ASSESSMENT_PENDING,
});
const getEmployeeAssesmentCompleted = (payload) => ({
    type: GET_EMPLOYEE_ASSESSMENT_SUCCESS,
    payload,
});
const getEmployeeAssesmentFailed = (error) => ({
    type: GET_EMPLOYEE_ASSESSMENT_FAILED,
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
export const getEmployeeAssessmentList = (data) => {
    return (dispatch) => {
        dispatch(getEmployeeAssesmentPending());
        return getEmployeeAssessmentAPI(data)
            .then((response) => {
                if (response.status === 200) {
                    dispatch(getEmployeeAssesmentCompleted(response.data));
                } else {
                    dispatch(getEmployeeAssesmentFailed('error'));
                }
            })
            .catch((error) => {
                dispatch(getEmployeeAssesmentFailed(error));
            });
    };
};
