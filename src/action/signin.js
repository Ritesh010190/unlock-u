import { signInAPI } from '../services/SigninService';
import * as actionTypes from './actionTypes';


const signInPending = () => ({
    type: actionTypes.SIGIN_PENDING
})

const signInCompleted = (payload) => ({
    type: actionTypes.SIGIN_SUCCESS,
    payload
})

const signInFailed = (error) => ({
    type: actionTypes.SIGIN_FAILED,
    error
})
const logoutSuccess = () => ({
    type: actionTypes.LOGOUT
})


export const logoutAction = () => {
    return dispatch => {
        dispatch(logoutSuccess());
    }
}

export const sigInAction = (data) => {
    return dispatch => {
        dispatch(signInPending())
        return signInAPI(data)
            .then(response => {
                dispatch(signInCompleted(response.data));
            })
            .catch(error => {
                dispatch(signInFailed(error))
            })
    }
}
