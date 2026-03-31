// export const API_BASE_URL = "https://localhost:7057/api";
// export const API_STATIC_FOLDER_ASSETIMAGE = "https://localhost:7057/uploads/assetimage";
// export const API_STATIC_FOLDER_USERPROFILEIMAGE = "https://localhost:7057/uploads/userprofileimage";

export const API_BASE_URL = "https://ssc-itam-uat-api.cma-cgm.com/api";
export const API_STATIC_FOLDER_ASSETIMAGE = "https://ssc-itam-uat-api.cma-cgm.com/uploads/assetimage";
export const API_STATIC_FOLDER_USERPROFILEIMAGE = "https://ssc-itam-uat-api.cma-cgm.com/uploads/userprofileimage";

export const EndPoints = {
    AREA: {
        GETALL: `${API_BASE_URL}/masarea/getall`,
        CHECKEXIST: `${API_BASE_URL}/masarea/checkexist`,
        INSERT: `${API_BASE_URL}/masarea/insert`,
        UPDATE: `${API_BASE_URL}/masarea/update`,
    },

    EMPLOYEEWORK: {
        GETALL: `${API_BASE_URL}/masemployeework/getall`,
        CHECKEXIST: `${API_BASE_URL}/masemployeework/checkexist`,
        INSERT: `${API_BASE_URL}/masemployeework/insert`,
        UPDATE: `${API_BASE_URL}/masemployeework/update`,
    },

    DISKSIZE: {
        GETALL: `${API_BASE_URL}/masharddisksize/getall`,
        CHECKEXIST: `${API_BASE_URL}/masharddisksize/checkexist`,
        INSERT: `${API_BASE_URL}/masharddisksize/insert`,
        UPDATE: `${API_BASE_URL}/masharddisksize/update`,
    },

    LOCATION: {
        GETALL: `${API_BASE_URL}/maslocation/getall`,
        GETACTIVE: `${API_BASE_URL}/maslocation/getactive`,
        CHECKEXIST: `${API_BASE_URL}/maslocation/checkexist`,
        INSERT: `${API_BASE_URL}/maslocation/insert`,
        UPDATE: `${API_BASE_URL}/maslocation/update`,
    },

    MAKETYPE: {
        GETALL: `${API_BASE_URL}/masmaketype/getall`,
        CHECKEXIST: `${API_BASE_URL}/masmaketype/checkexist`,
        INSERT: `${API_BASE_URL}/masmaketype/insert`,
        UPDATE: `${API_BASE_URL}/masmaketype/update`,
    },

    MODELTYPE: {
        GETALL: `${API_BASE_URL}/masmodeltype/getall`,
        CHECKEXIST: `${API_BASE_URL}/masmodeltype/checkexist`,
        INSERT: `${API_BASE_URL}/masmodeltype/insert`,
        UPDATE: `${API_BASE_URL}/masmodeltype/update`,
    },

    NETWORKEQUIMENT: {
        GETALL: `${API_BASE_URL}/masnetworkequiment/getall`,
        CHECKEXIST: `${API_BASE_URL}/masnetworkequiment/checkexist`,
        INSERT: `${API_BASE_URL}/masnetworkequiment/insert`,
        UPDATE: `${API_BASE_URL}/masnetworkequiment/update`,
    },

    RAM: {
        GETALL: `${API_BASE_URL}/masram/getall`,
        CHECKEXIST: `${API_BASE_URL}/masram/checkexist`,
        INSERT: `${API_BASE_URL}/masram/insert`,
        UPDATE: `${API_BASE_URL}/masram/update`,
    },

    STATUS: {
        GETALL: `${API_BASE_URL}/masstatus/getall`,
        CHECKEXIST: `${API_BASE_URL}/masstatus/checkexist`,
        INSERT: `${API_BASE_URL}/masstatus/insert`,
        UPDATE: `${API_BASE_URL}/masstatus/update`,
    },

    TEAM: {
        GETALL: `${API_BASE_URL}/masteam/getall`,
        CHECKEXIST: `${API_BASE_URL}/masteam/checkexist`,
        INSERT: `${API_BASE_URL}/masteam/insert`,
        UPDATE: `${API_BASE_URL}/masteam/update`,
    },

    VENDORNAME: {
        GETALL: `${API_BASE_URL}/masvendorname/getall`,
        CHECKEXIST: `${API_BASE_URL}/masvendorname/checkexist`,
        INSERT: `${API_BASE_URL}/masvendorname/insert`,
        BULKINSERT: `${API_BASE_URL}/masvendorname/bulkinsert`,
        UPDATE: `${API_BASE_URL}/masvendorname/update`,
    },

    WARRANTYSTATUS: {
        GETALL: `${API_BASE_URL}/maswarrantystatus/getall`,
        CHECKEXIST: `${API_BASE_URL}/maswarrantystatus/checkexist`,
        INSERT: `${API_BASE_URL}/maswarrantystatus/insert`,
        UPDATE: `${API_BASE_URL}/maswarrantystatus/update`,
    },

    ASSETLOCATIONCATEGORY: {
        GETALL: `${API_BASE_URL}/masassetlocationcategory/getall`,
        GETCATEGORYBYLOCID: `${API_BASE_URL}/masassetlocationcategory/getcategorybylocid`,
        CHECKEXIST: `${API_BASE_URL}/masassetlocationcategory/checkexist`,
        INSERT: `${API_BASE_URL}/masassetlocationcategory/insert`,
        UPDATE: `${API_BASE_URL}/masassetlocationcategory/update`,
    },

    ASSETLOCATIONTYPE: {
        GETALL: `${API_BASE_URL}/masassetlocationtype/getall`,
        GETLOCATIONTYPEBYLOCIDANDCATID: `${API_BASE_URL}/masassetlocationtype/getloctypebylocidcatid`,
        CHECKEXIST: `${API_BASE_URL}/masassetlocationtype/checkexist`,
        INSERT: `${API_BASE_URL}/masassetlocationtype/insert`,
        UPDATE: `${API_BASE_URL}/masassetlocationtype/update`,
    },

    ASSETSPECIFICLOCATION: {
        GETALL: `${API_BASE_URL}/masassetspecificlocation/getall`,
        CHECKEXIST: `${API_BASE_URL}/masassetspecificlocation/checkexist`,
        INSERT: `${API_BASE_URL}/masassetspecificlocation/insert`,
        UPDATE: `${API_BASE_URL}/masassetspecificlocation/update`,
        GET_SPECIFIC_LOCATION_BY_LOCID: `${API_BASE_URL}/masassetspecificlocation/getspecificlocationbylocid`,
        GET_SPECIFIC_LOCATION_BY_LOCIDS: `${API_BASE_URL}/masassetspecificlocation/getspecificlocationbylocids`,
        GET_SPECIFIC_LOCATION_BY_LOCNAME: `${API_BASE_URL}/masassetspecificlocation/getspecificlocationbylocname`,
    },

    DEVICETYPE: {
        GETALL: `${API_BASE_URL}/masdevicetype/getall`,
        GETDEVICETYPEFORASSET: `${API_BASE_URL}/masdevicetype/getdevicetypeforasset`,
        GET_FIELD_BY_DEVID_AND_TYPE: `${API_BASE_URL}/masdevicetype/getfieldbydevidandtype`,
        GET_DEVICETYPE_FOR_REPORT: `${API_BASE_URL}/masdevicetype/getdevicetypeforreport`,
        GET_DEVICETYPE_FOR_DASHBOARD: `${API_BASE_URL}/masdevicetype/getdevicetypefordashboard`,
        GETACTIVE: `${API_BASE_URL}/masdevicetype/getactive`,
        CHECKEXIST: `${API_BASE_URL}/masdevicetype/checkexist`,
        INSERT: `${API_BASE_URL}/masdevicetype/insert`,
        UPDATE: `${API_BASE_URL}/masdevicetype/update`,
        UPDATE_SETUPFIELD_ASSET: `${API_BASE_URL}/masdevicetype/updatesetupfieldasset`,
        UPDATE_SETUPFIELD: `${API_BASE_URL}/masdevicetype/updatesetupfield`,
    },

    ADD_ASSET: {
        GET_CONTROL: `${API_BASE_URL}/operaddasset/getcontrol`,
        GET_BYID: `${API_BASE_URL}/operaddasset/getbyid`,
        GET_ASSET_FORM_BYID: `${API_BASE_URL}/operaddasset/getassetformbyid`,
        GET_ASSET_QUEUE_BYPAGETYPE: `${API_BASE_URL}/operaddasset/getassetqueue`,
        GET_ASSET_HISTORY_BYID: `${API_BASE_URL}/operaddasset/getassethistorybyid`,
        GET_ASSET_BULKUPLOAD_TEMPLATE: `${API_BASE_URL}/operaddasset/gettemplateasset`,
        GET_CONTROL_ONLOAD: `${API_BASE_URL}/operaddasset/getcontrolonload`,
        GET_ADD_ASSET_INITIAL_DROPDOWN: `${API_BASE_URL}/operaddasset/getaddassetinitialdropdown`,
        INSERT: `${API_BASE_URL}/operaddasset/insert`,
        UPDATE: `${API_BASE_URL}/operaddasset/update`,
        BULKINSERT_ASSET: `${API_BASE_URL}/operaddasset/bulkinsertasset`,
        UPDATE_STATUS_ASSET: `${API_BASE_URL}/operaddasset/updateassetstatus`,
        GET_ASSETSTATUS_COUNT: `${API_BASE_URL}/operaddasset/getassetstatuscount`,
        GET_MPAT: `${API_BASE_URL}/operaddasset/getmpat`,
    },

    MOVE_ASSET: {
        GET_MOVE_ASSET_QUEUE_BYPAGETYPE: `${API_BASE_URL}/moveasset/getmoveassetqueue`,
    },

    MANAGE_USER: {
        GETALL: `${API_BASE_URL}/manageuser/getall`,
        GET_USER_BY_LOGINID: `${API_BASE_URL}/manageuser/getuserbyloginid`,
        GETBYID: `${API_BASE_URL}/manageuser/getbyid`,
        CHECKEXIST: `${API_BASE_URL}/manageuser/checkexist`,
        CHECKEXIST_LOGIN_ID: `${API_BASE_URL}/manageuser/checkexistloginid`,
        CHECKEXIST_EMAIL_ID: `${API_BASE_URL}/manageuser/checkexistemailid`,
        CHECKEXIST_EMP_ID: `${API_BASE_URL}/manageuser/checkexistempid`,
        INSERT: `${API_BASE_URL}/manageuser/insert`,
        UPDATE: `${API_BASE_URL}/manageuser/update`,
        UPDATE_PROFILE: `${API_BASE_URL}/manageuser/updateprofile`,
    },


    REPORT_ASSET: {
        REPORT_ASSET_DAILY: `${API_BASE_URL}/reportasset/getassetdaily`,
        REPORT_ASSET_WEEKLY: `${API_BASE_URL}/reportasset/getassetweekly`,
        REPORT_ASSET__MONTHLY: `${API_BASE_URL}/reportasset/getassetmonthly`,

        REPORT_MOVE_ASSET_DAILY: `${API_BASE_URL}/reportmoveasset/getmoveassetdaily`,
        REPORT_MOVE_ASSET_WEEKLY: `${API_BASE_URL}/reportmoveasset/getmoveassetweekly`,
        REPORT_MOVE_ASSET__MONTHLY: `${API_BASE_URL}/reportmoveasset/getmoveassetmonthly`,
    },

    REPORT_ASSET_MOVEMENT: {
        REPORT_ASSET_DAILY: `${API_BASE_URL}/reportasset/getassetdaily`,
        REPORT_ASSET_WEEKLY: `${API_BASE_URL}/reportasset/getassetweekly`,
        REPORT_ASSET__MONTHLY: `${API_BASE_URL}/reportasset/getassetmonthly`,
    },

    DASHBOARD: {
        GET_DASHBOARD_DATA: `${API_BASE_URL}/dashboard/dashboarddata`,
        GET_DASHBOARD_MAIN: `${API_BASE_URL}/dashboard/dashboardmain`,
    },

    LOGIN: {
        SSO_LOGIN_GET_URL: `${API_BASE_URL}/account/login`,
        SSO_AUTHENDICATE: `${API_BASE_URL}/sso/ssoauthendicate`,
    }

};
