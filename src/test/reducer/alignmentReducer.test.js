import alignReducer from '../../reducers/alignment';

describe('Alignment Reducer', () => {
    it('should handle initial state', () => {
        expect(alignReducer(undefined, {})).toEqual({
            alignResult: [],
	        alignStatus: '',
        });
    });	
});

