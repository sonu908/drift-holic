import {
  ADD_RECENT_SEARCH,
  APPLY_FILTER,
  CLEAR_RECENT_SEARCH,
  REMOVE_SELECTED_RECENT, RESET_FILTER
} from '@/constants/constants';

const initState = {
  recent: [],
  keyword: '',
  brand: '',
  minPrice: 0,
  maxPrice: 0,
  sortBy: ''
};

const MAX_RECENT = 8;

export default (state = initState, action) => {
  switch (action.type) {
    case ADD_RECENT_SEARCH: {
      const keyword = (action.payload || '').trim();
      if (!keyword) return state;
      return {
        ...state,
        recent: [keyword, ...state.recent.filter((k) => k !== keyword)].slice(0, MAX_RECENT)
      };
    }
    case RESET_FILTER:
      return { ...initState, recent: state.recent };
    case CLEAR_RECENT_SEARCH:
      return {
        ...state,
        recent: []
      };
    case REMOVE_SELECTED_RECENT:
      return {
        ...state,
        recent: state.recent.filter((item) => item !== action.payload)
      };
    case APPLY_FILTER:
      return {
        ...state,
        ...action.payload
      };
    default:
      return state;
  }
};
