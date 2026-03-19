import {
  MACHINE_COUNTS,
  DECREASE_COUNTS,
  INITIAL_COUNTS,
  SET_MACHINE_REACHED_COUNTS,
  SET_MACHINE_HYPOTHECATED_COUNTS, MACHINE_STOCKCNT, STOCK_MACHINE,
  CALCULATE_HYPOTHECATED_COUNTS, NEEDTOINCREATE, WILLING_TO_HYPOTHECATE, STOCK_COUNT,ASSET_PURCHASE
} from "../actionTypes/MachineTypes";
import { isLocalStorageAvail } from '../../Context/CoAppContext'
const counts = isLocalStorageAvail();
let machineInitialState = {
  count: counts ? counts.count : 0,
  statusForMachineReached: false,
  HypothecatedCount: 0,
  toBeIncrearedCount: 0,
  willingToHypothicate: 0,
  stockDetails: 1,
  machineStockDetails: {
    totalMachineCnt: 0,
    currentMcCnt: 0

  },
  stockMachineDetails: {
    totalCnt: 0,
    currentCnt: 0
  },
  assetPurchase:{
    
  }
};

const machineTypeReducer = (state = machineInitialState, action) => {
  // state = Object.assign({}, state, {});
  switch (action.type) {
    case INITIAL_COUNTS:
      return {
        ...state,
        count: action.payload
      }
    case STOCK_MACHINE:
      const { total, current } = action.payload;
      return {
        ...state,
        stockMachineDetails: {
          ...state.stockMachineDetails,
          ...(total && current && { totalCnt: total }),
          currentCnt:  current,

        }
      }
    case MACHINE_STOCKCNT:
      const { totalCnt, currentMcCnt } = action.payload
      return {
        ...state,
        machineStockDetails: {
          ...state.machineStockDetails,
          ...(totalCnt && currentMcCnt && { totalMachineCnt: totalCnt }),
          currentMcCnt: currentMcCnt
        }
      }
    case STOCK_COUNT:
      return {
        ...state,
        stockDetails: action.payload
      }
    case MACHINE_COUNTS:
      return {
        ...state,
        count: action.payload
      };
    case SET_MACHINE_REACHED_COUNTS:
      return {
        ...state,
        statusForMachineReached: action.payload
      }
    case DECREASE_COUNTS:
      return {
        ...state,
        count: action.payload ? state.count - 1 : state.count
      }
    // if (action.payload === 0) {
    //   state.count = action.payload;
    // } else {
    //   state.count = action.payload - 1;
    // }

    // return state;
    case NEEDTOINCREATE:
      // if (action.operation === 'deg') {
      //   state.toBeIncrearedCount = state.toBeIncrearedCount - action.payload;
      // } else {
      //   state.toBeIncrearedCount = action.payload;
      // }
      return {
        ...state,
        toBeIncrearedCount: action.operation === 'deg' ? state.toBeIncrearedCount - action.payload : action.payload

      };
    case SET_MACHINE_HYPOTHECATED_COUNTS:
      // state.HypothecatedCount = action.payload;
      return { ...state, HypothecatedCount: action.payload };
    case WILLING_TO_HYPOTHECATE:
      // state.HypothecatedCount = action.payload;
      return { ...state, willingToHypothicate: action.payload };
    case CALCULATE_HYPOTHECATED_COUNTS:
      // console.log( action.payload,"calculated value")
      // if(action.payload.currentValue !== ""){
      //   console.log(state.HypothecatedCount,parseInt(action.payload.currentValue),"****")
      //   state.HypothecatedCount = state.HypothecatedCount-parseInt(action.payload.currentValue)
      //   return state
      // }
      // state.HypothecatedCount = action.payload;
      return { ...state, HypothecatedCount: action.payload };
    case ASSET_PURCHASE:
       
      return{
        ...state,
        assetPurchase:action.payload
      }
    default:
      return state;
  }
};

export default machineTypeReducer;
