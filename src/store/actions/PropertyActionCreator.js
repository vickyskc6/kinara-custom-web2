import {
    PROPERTY_DECREASE_COUNTS,
    PROPERTY_COUNTS,
    TOTAL_PROPERTY_COUNT,
    PROPERTY_NAME,
    SET_PROPERTY_REACHED_COUNTS,
} from "../actionTypes/PropertyTypes";

export const updatePropertyCount = (count) => {
    return {
        // type: PROPERTY_COUNTS,
        // payload: count,
    };
};

export const DecreasePropertyCount = (count) => {
    return {
        type: PROPERTY_DECREASE_COUNTS,
        payload: count,
    };
};

export const setinitialPropertyCount = (count) => {
    return {
        type: PROPERTY_COUNTS,
        payload: count,
    };
};

export const setPropertyName = (count) => {
    return {
        type: PROPERTY_NAME,
        payload: count,
    };
};

export const setPropertyReachedStatus = (data) => {
    return {
        type: SET_PROPERTY_REACHED_COUNTS,
        payload: data,
    };
};

export const totalPropertyCount = (data) => {
    return {
        type: TOTAL_PROPERTY_COUNT,
        payload: data,
    };
};