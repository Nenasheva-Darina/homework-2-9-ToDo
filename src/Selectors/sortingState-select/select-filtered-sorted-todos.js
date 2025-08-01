import { createSelector } from 'reselect';

const getToDoList = (state) => state.todoState.toDoList;
const getAlphabeticalSortEnabled = (state) =>
  state.sortingState.isAlphabeticalSortEnabled;
const getSearchInputValue = (state) => state.searchState.searchInputValue;

export const selectFilteredAndSortedTodos = createSelector(
  [getToDoList, getSearchInputValue, getAlphabeticalSortEnabled],
  (toDoList, searchInputValue, isAlphabeticalSortEnabled) => {
    let filteredTodos = [...toDoList];

    if (searchInputValue) {
      filteredTodos = filteredTodos.filter((todo) =>
        todo.title.toLowerCase().includes(searchInputValue.toLowerCase())
      );
    }

    let sortedTodos = [...filteredTodos];
    if (isAlphabeticalSortEnabled) {
      sortedTodos = [...sortedTodos].sort((a, b) =>
        a.title.localeCompare(b.title, 'ru')
      );
    }

    return sortedTodos;
  }
);
