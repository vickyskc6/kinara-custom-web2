import React from 'react';
import { store } from '../store/index';

const CoAppContext = React.createContext({
    coAppCnt: 0,
    currentCoAppCount: 'coApp_Family',
    pageHeading: "Co-Applicant",
    auther: 'dharmadurai',
    loanType: '',
    isFamilyLapFlow: false,
});
export default CoAppContext;

export const MainAppContext = React.createContext({
    formValue: {},
});




export function isLocalStorageAvail() {
    try {
        if (typeof window.localStorage !== 'undefined' && localStorage.getItem([`persist:root`]) !== null) {
            let value = JSON.parse(localStorage.getItem([`persist:root`]));
            var counts = JSON.parse(value.machine);
            return counts
        }
    } catch (error) {
        return 1 || store.getState();
    }
}
export function isLocalPropertyAvail() {
    try {
        if (localStorage.getItem([`persist:root`]) !== null) {
            let value = JSON.parse(localStorage.getItem([`persist:root`]));
            var counts = JSON.parse(value.property);
            return counts
        }

    } catch (error) {
        return 1 || store.getState();
    }
}
export function isLocalBankDetailsAvail() {
    try {
        if (localStorage.getItem([`persist:root`]) !== null) {
            let value = JSON.parse(localStorage.getItem([`persist:root`]));
            var counts = JSON.parse(value.bank);
            return counts
        }

    } catch (error) {
        return 1 || store.getState();
    }
}
export function localStorageAuth() {
    try {
        const getToken = window.a8Token ? window.a8Token : localStorage.getItem('token');
        return getToken;
    } catch (error) {
        return false
    }
};

export function localStoreAvailable() {
    try {
        if (typeof window.localStorage !== 'undefined') {
            return true
        }
    } catch (error) {
        return false
    }
}

export const setGlobalAuth = (value) => {
    if (typeof window !== "undefined") {
        window.a8Token = value;
    }
}
