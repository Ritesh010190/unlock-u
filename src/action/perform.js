import { getAssessmentTeamAPI, getEmployeeAssessmentAPI } from '../services/OkrService';
import {
    GET_ACCESS_TEAM_LIST_FAILED,
    GET_ACCESS_TEAM_LIST_PENDING,
    GET_ACCESS_TEAM_LIST_SUCCESS,
    GET_EMPLOYEE_ACCESSMENT_FAILED,
    GET_EMPLOYEE_ACCESSMENT_PENDING,
    GET_EMPLOYEE_ACCESSMENT_SUCCESS,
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
