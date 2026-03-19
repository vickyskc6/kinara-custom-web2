import { adjustEventLogging } from '../../chatBot'
export function debounce(...arg) {
    let timer;
    return function ({ callBack, delay = 500 }) {
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
            return arg.length ? callBack(...arg) : callBack(arg)
        }, delay)
    }
}
export const debounceMethod = debounce();
export function updateAdjustEvent(name, type, dispatch) {
    debounceMethod({ callBack: () => adjustEventLogging({ dispatch, eventName: name, eventType: type }), delay: 500 })
}


// date format DD-MM-YYYY HH:mm:ss
export function formatDateValue(params) {
    let today = new Date();
    let day = today.getDate() + "";
    let month = (today.getMonth() + 1) + "";
    let year = today.getFullYear() + "";
    let hour = today.getHours() + "";
    let minutes = today.getMinutes() + "";
    let seconds = today.getSeconds() + "";

    day = checkZero(day);
    month = checkZero(month);
    year = checkZero(year);
    hour = checkZero(hour);
    minutes = checkZero(minutes);
    seconds = checkZero(seconds);

    return day + "-" + month + "-" + year + " " + hour + ":" + minutes + ":" + seconds;

    function checkZero(data) {
        // eslint-disable-next-line eqeqeq
        if (data.length == 1) {
            data = "0" + data;
        }
        return data;
    }
}