import {
  ADD_RECENT_SEARCH,
  APPLY_FILTER,
  CLEAR_RECENT_SEARCH,
  REMOVE_SELECTED_RECENT, RESET_FILTER
} from '@/constants/constants';

export const addRecentSearch = (keyword) => ({
  type: ADD_RECENT_SEARCH,
  payload: keyword
});

export const resetFilter = () => ({
  type: RESET_FILTER
});

export const clearRecentSearch = () => ({
  type: CLEAR_RECENT_SEARCH
});

export const removeSelectedRecent = (keyword) => ({
  type: REMOVE_SELECTED_RECENT,
  payload: keyword
});

export const applyFilter = (filters) => ({
  type: APPLY_FILTER,
  payload: filters
});
