import {
	allRecognizeListApi,
	saveRecognizeApi,
} from '../services/RecognizeService';
import {
	GET_RECOGNIZE_LIST_PENDING,
	GET_RECOGNIZE_LIST_SUCCESS,
	GET_RECOGNIZE_LIST_FAILED,

} from './actionTypes';


const GetRecognizeDataPending = () => ({
    type: GET_RECOGNIZE_LIST_PENDING,
});
const GetRecognizeDataCompleted = (payload) => ({
    type: GET_RECOGNIZE_LIST_SUCCESS,
    payload,
});
const GetRecognizeDataFailed = (error) => ({
    type: GET_RECOGNIZE_LIST_FAILED,
    payload: error,
});

export const getRecognizationPostListing = (data) => {
    return (dispatch) => {
        dispatch(GetRecognizeDataPending());
        return allRecognizeListApi(data)
            .then((response) => {
                if (response.status === 200) {
                    dispatch(GetRecognizeDataCompleted(response.data));
                } else {
                    dispatch(GetRecognizeDataFailed('error'));
                }
            })
            .catch((error) => {
                dispatch(GetRecognizeDataFailed(error));
            });
    };
};

export const getAllRecognizePost = (data) => {
	return () => {
		return allRecognizeListApi(data);
	};
}

export const saveRecognizePost = (data) => {
	return () => {
		return saveRecognizeApi(data);
	};
}
