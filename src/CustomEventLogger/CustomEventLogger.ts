import { default as ApiClient } from "a8forms-api-client";
import { APP_BASEURL } from "../baseUrl/baseUrl";
import { localStorageAuth } from "../Context/CoAppContext";
import { message } from "antd";





export const CustomEventLogger = async (eventTitle: any, loggerData: any, currentInstanceVal?: any) => {


    if (currentInstanceVal) {
        let authToken: any = localStorageAuth();
        let { id, assignee, /* executionId */
            processDefinitionId, processInstanceId,
            taskDefinitionKey } = currentInstanceVal;

        let eventLoggerBody = {
            userId: assignee,
            instanceId: processInstanceId,
            defKey: taskDefinitionKey,
            rootInstanceId: processInstanceId,
            defId: processDefinitionId,
            taskId: id,
            eventName: eventTitle,
            properties: loggerData

        }
        let isValidUrl = APP_BASEURL.replace('.com/', '.com')
        let apiClient = new ApiClient(isValidUrl, `Bearer ${authToken}`);
        try {
            let customEventLogger = await apiClient.customEventLogger(eventLoggerBody);
            return customEventLogger;

        } catch (error) {
        }
    }




}



//system info update 

export const documentUploadCustomeEventLogger = async (eventName: any, data: any, auditLogData?: any) => {
    return new Promise((resolve, reject) => {

        const successLogic = (position: any) => {
            let { coords: { latitude, longitude } } = position
            if (latitude && longitude) {
                //user os names
                let agent: any = { browser: { name: null, version: null, v: null, userAgent: null, app: null, os: null }, mobile: false, pointlock: false };

                // let  navigatorVersion = navigator.appVersion;
                let navigatorAgt = navigator.userAgent;
                let browserName = navigator.appName;
                let fullVersion = '' + parseFloat(navigator.appVersion);
                let majorVersion = parseInt(navigator.appVersion, 10);
                let nameOffset, verOffset, ix;
                agent.pointlock = 'pointerLockElement' in document ||
                    'mozPointerLockElement' in document ||
                    'webkitPointerLockElement' in document;

                // In Opera, the true version is after "Opera" or after "Version"
                if ((verOffset = navigatorAgt.indexOf("Opera")) !== -1) {
                    browserName = "Opera";
                    fullVersion = navigatorAgt.substring(verOffset + 6);
                    if ((verOffset = navigatorAgt.indexOf("Version")) !== -1)
                        fullVersion = navigatorAgt.substring(verOffset + 8);
                }
                // In MSIE, the true version is after "MSIE" in userAgent
                else if ((verOffset = navigatorAgt.indexOf("MSIE")) !== -1) {
                    browserName = "Microsoft Internet Explorer";
                    fullVersion = navigatorAgt.substring(verOffset + 5);
                }
                // In Chrome, the true version is after "Chrome"
                else if ((verOffset = navigatorAgt.indexOf("Chrome")) !== -1) {
                    browserName = "Chrome";
                    fullVersion = navigatorAgt.substring(verOffset + 7);
                }
                // In Safari, the true version is after "Safari" or after "Version"
                else if ((verOffset = navigatorAgt.indexOf("Safari")) !== -1) {
                    browserName = "Safari";
                    fullVersion = navigatorAgt.substring(verOffset + 7);
                    if ((verOffset = navigatorAgt.indexOf("Version")) !== -1)
                        fullVersion = navigatorAgt.substring(verOffset + 8);
                }
                // In Firefox, the true version is after "Firefox"
                else if ((verOffset = navigatorAgt.indexOf("Firefox")) !== -1) {
                    browserName = "Firefox";
                    fullVersion = navigatorAgt.substring(verOffset + 8);
                }
                // In most other browsers, "name/version" is at the end of userAgent
                else if ((nameOffset = navigatorAgt.lastIndexOf(' ') + 1) <
                    (verOffset = navigatorAgt.lastIndexOf('/'))) {
                    browserName = navigatorAgt.substring(nameOffset, verOffset);
                    fullVersion = navigatorAgt.substring(verOffset + 1);
                    if (browserName.toLowerCase() === browserName.toUpperCase()) {
                        browserName = navigator.appName;
                    }
                }
                // trim the fullVersion string at semicolon/space if present
                if ((ix = fullVersion.indexOf(";")) !== -1)
                    fullVersion = fullVersion.substring(0, ix);
                if ((ix = fullVersion.indexOf(" ")) !== -1)
                    fullVersion = fullVersion.substring(0, ix);

                majorVersion = parseInt('' + fullVersion, 10);
                if (isNaN(majorVersion)) {
                    fullVersion = '' + parseFloat(navigator.appVersion);
                    majorVersion = parseInt(navigator.appVersion, 10);
                }
                agent.browser.name = browserName;
                agent.browser.version = fullVersion;
                agent.browser.v = majorVersion;
                agent.browser.app = navigator.appName;
                agent.browser.userAgent = navigator.userAgent;
                let OSName = "Unknown OS";
                if (navigator.appVersion.indexOf("Win") !== -1) OSName = "Windows";
                if (navigator.appVersion.indexOf("Mac") !== -1) OSName = "MacOS";
                if (navigator.appVersion.indexOf("X11") !== -1) OSName = "UNIX";
                if (navigator.appVersion.indexOf("Linux") !== -1) OSName = "Linux";

                agent.browser.os = OSName;
                agent.mobile = (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
                let customeEventPayload = {
                    eventName,
                    location: {
                        latitude, longitude
                    },
                    date: new Date(),
                    browserDetails: { browserName: agent.browser.name, version: agent.browser.version },
                    device: agent.mobile ? 'mobile' : 'laptop or desktop',
                    systemInfo: { os: agent.browser.os, userAgent: agent.browser.userAgent }
                }
                resolve(customeEventPayload)
                CustomEventLogger('auditlogs', { [eventName]: { ...customeEventPayload }, ...auditLogData }, data)
            } reject(false)
        }

         navigator.geolocation.getCurrentPosition(successLogic, () =>{message.info('Unable to get location please enable location')}, { enableHighAccuracy: true, maximumAge: Infinity })
    })

}