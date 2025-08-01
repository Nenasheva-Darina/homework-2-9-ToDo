import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import { searchReducer, sortingReducer, todoReducer } from '../Reducers';
import { thunk } from 'redux-thunk';

const reducer = combineReducers({
  searchState: searchReducer,
  sortingState: sortingReducer,
  todoState: todoReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  reducer,
  composeEnhancers(applyMiddleware(thunk))
);
