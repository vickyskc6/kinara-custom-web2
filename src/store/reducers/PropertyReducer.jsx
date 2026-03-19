import {
  PROPERTY_COUNTS,
  PROPERTY_DECREASE_COUNTS,
  PROPERTY_NAME,
  SET_PROPERTY_REACHED_COUNTS,
  TOTAL_PROPERTY_COUNT,
} from "../actionTypes/PropertyTypes";
import { isLocalPropertyAvail } from '../../Context/CoAppContext'
let counts = isLocalPropertyAvail();

let propertyInitialState = {
  count: counts ? counts.count : 0,
  // count:0,
  propertyName: {},
  propertyReachedStatus: false,
  totalPropertyCount: 0,
};

const propertyTypeReducer = (state = propertyInitialState, action) => {
  state = Object.assign({}, state, {});
  switch (action.type) {
    case PROPERTY_COUNTS:
      state.count = action.payload;
      return state;
    // case PROPERTY_COUNTS:
    //   state.count = action.payload;
    //   return state;
    case PROPERTY_NAME:
      state.propertyName = Object.assign(state.propertyName, action.payload);
      return state;
    case SET_PROPERTY_REACHED_COUNTS:
      state.propertyReachedStatus = action.payload;
      return state;

    case TOTAL_PROPERTY_COUNT:
      state.totalPropertyCount = action.payload;
      return state;

    case PROPERTY_DECREASE_COUNTS:
      if (action.payload === 0) {
        state.count = action.payload;
      } else {
        state.count = action.payload - 1;
      }

      return state;
    default:
      return state;
  }
};

export default propertyTypeReducer;
