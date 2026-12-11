import {
  ADD_PRODUCT_SUCCESS,
  CLEAR_SEARCH_STATE, EDIT_PRODUCT_SUCCESS,
  GET_PRODUCTS_SUCCESS, REMOVE_PRODUCT_SUCCESS,
  SEARCH_PRODUCT_SUCCESS
} from '@/constants/constants';

const initState = {
  items: [],
  // True once the catalogue has been loaded, so an empty list stays empty.
  seeded: false,
  searchedProducts: { items: [] }
};

export default (state = initState, action) => {
  switch (action.type) {
    case GET_PRODUCTS_SUCCESS:
      return {
        ...state,
        items: action.payload,
        seeded: true
      };
    case ADD_PRODUCT_SUCCESS:
      return {
        ...state,
        items: [action.payload, ...state.items]
      };
    case SEARCH_PRODUCT_SUCCESS:
      return {
        ...state,
        searchedProducts: { items: action.payload }
      };
    case CLEAR_SEARCH_STATE:
      return {
        ...state,
        searchedProducts: initState.searchedProducts
      };
    case REMOVE_PRODUCT_SUCCESS:
      return {
        ...state,
        items: state.items.filter((product) => product.id !== action.payload)
      };
    case EDIT_PRODUCT_SUCCESS:
      return {
        ...state,
        items: state.items.map((product) => (product.id === action.payload.id
          ? { ...product, ...action.payload.updates }
          : product))
      };
    default:
      return state;
  }
};
