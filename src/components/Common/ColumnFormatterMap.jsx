import { assetStatus } from "../Data/AssetStatus";

export const ColumnFormatterMap = {
    datetime: (value) => formatDateTime(value),
    date: (value) => formatDate(value),
    currency: (value) => formatCurrency(value),
    statusColor: (value, statusId) => formatStatusColor(value, statusId),
    statusName: (value, statusId) => formatStatusName(value, statusId)
};

export const formatDateTime = (value) => {
    if (!value) return "";

    const date = new Date(value);
    if (isNaN(date)) return value;

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    }).format(date);
};

export const formatStatusName = (value, statusId) => {
   
    if (value !== null && value !== undefined) {
        const assetStatusData = assetStatus.find(x => x.assetStatusId === value);

        let assetStatusName = "";
        if (assetStatusData === null || assetStatusData === undefined) {
            assetStatusName = "";
        }
        else {
            assetStatusName = assetStatusData.assetStatusName;
        }

        let assetStatusColor = "#ffffff";
        if (assetStatusData === null || assetStatusData === undefined) {
            assetStatusColor = "#ffffff";
        }
        else {
            assetStatusColor = assetStatusData.assetStatusColor;
        }

        return (
            <span
                style={{
                    backgroundColor: assetStatusColor,
                    color: "white",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    fontSize: "12px"
                }}
            >
                {assetStatusName}
            </span>

        );
    }
};

export const formatStatusColor = (value, statusId) => {


    if (value !== null && value !== undefined) {
        const assetStatusData = assetStatus.find(x => x.assetStatusId === statusId);

        let assetStatusColor = "#ffffff";
        if (assetStatusData === null || assetStatusData === undefined) {
            assetStatusColor = "#ffffff";
        }
        else {
            assetStatusColor = assetStatusData.assetStatusColor;
        }

        return (
            <span
                style={{
                    backgroundColor: assetStatusColor,
                    color: "white",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    fontSize: "12px"
                }}
            >
                {value}
            </span>
        );
    }
};
