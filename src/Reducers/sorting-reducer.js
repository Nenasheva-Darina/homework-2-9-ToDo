export const initialSortingState = {
  isAlphabeticalSortEnabled: false,
};

export const sortingReducer = (state = initialSortingState, action) => {
  const { type, payload } = action;
  switch (type) {
    case 'TOGGLE_ALPHABETICAL_SOR':
      return {
        ...state,
        isAlphabeticalSortEnabled: !state.isAlphabeticalSortEnabled,
      };

    default:
      return state;
  }
};
