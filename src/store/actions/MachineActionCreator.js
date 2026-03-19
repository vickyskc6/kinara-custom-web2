import { ASSET_PURCHASE, MACHINE_COUNTS, DECREASE_COUNTS, STOCK_MACHINE, STOCK_COUNT, MACHINE_STOCKCNT, NEEDTOINCREATE, INITIAL_COUNTS, WILLING_TO_HYPOTHECATE, SET_MACHINE_REACHED_COUNTS, SET_MACHINE_HYPOTHECATED_COUNTS, CALCULATE_HYPOTHECATED_COUNTS } from '../actionTypes/MachineTypes'

export const updateMachineCount = (count) => {

    return {
        type: MACHINE_COUNTS,
        payload: count
    }
}

export const DecreaseMachineCount = (count) => { return { type: DECREASE_COUNTS, payload: count } }
export const needtoIncreaseCount = (count, operation) => { return { type: NEEDTOINCREATE, operation, payload: count } }
export const willingToHypothicate = (count) => { return { type: WILLING_TO_HYPOTHECATE, payload: count } }
export const stockCount = (count) => { return { type: STOCK_COUNT, payload: count } }
export const assetPurchase = (count) => { return { type: ASSET_PURCHASE, payload: count } }

export const setInitialCount = (count) => { return { type: INITIAL_COUNTS, payload: count } }

export const setMachineReachedStatus = (data) => { return { type: SET_MACHINE_REACHED_COUNTS, payload: data, }; };
export const machineStockCnt = (data) => { return { type: MACHINE_STOCKCNT, payload: data, }; };
export const stockMachineCnt = (data) => { return { type: STOCK_MACHINE, payload: data, }; };


export const setMachineHypothecatedCount = (data) => {
    return {
        type: SET_MACHINE_HYPOTHECATED_COUNTS,
        payload: data,
    };
};

export const calculateHypothecatedCount = data => {
    console.log(data, "machine count")
    return {
        type: CALCULATE_HYPOTHECATED_COUNTS,
        payload: data
    }
}


