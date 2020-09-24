import peopleReducer from '../../reducers/people';

describe('People Reducer', () => {
    it('should handle initial state', () => {
        expect(peopleReducer(undefined, {})).toEqual({
            peopleViewStatus: '',
	        peopleViewResult: [],
        });
    });	
});

