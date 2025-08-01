export const initialSearchState = {
  searchInputValue: '',
  searchFlag: false,
};

export const searchReducer = (state = initialSearchState, action) => {
  const { type, payload } = action;
  switch (type) {
    case 'SET_SEARCH_INPUT_VALUE':
      return {
        ...state,
        searchInputValue: payload,
      };
    case 'SET_SEARCH_FLAG':
      return {
        ...state,
        searchFlag: payload,
      };

    default:
      return state;
  }
};
