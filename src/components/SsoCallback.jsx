import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuthProvider } from "./Auth";

const SsoCallback = () => {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { login } = useAuthProvider();

    useEffect(() => {

        const dataParam = searchParams.get("data");
        fetchData(dataParam);

    }, []);

    const fetchData = (dataParam) => {
        const decoded = atob(dataParam);
        const decodedParam = JSON.parse(decoded);
        console.log('decodedParam', decodedParam);

        if (decodedParam?.IsSuccess) {
            if (decodedParam?.IsValid) {
                login(decodedParam.Data);
                localStorage.setItem("userData", JSON.stringify(decodedParam.Data));
                console.log('decodedParam.Data.designation', decodedParam.Data.designation);
                // navigate(`/dashboard`);
                let designation = decodedParam.Data.designation;

                if (designation.toLowerCase() === 'admin' || designation.toLowerCase() === 'manager')
                    navigate(`/dashboard`);
                else if (designation.toLowerCase() === 'finance_admin' || designation.toLowerCase() === 'finance admin')
                    navigate(`/reportassetdaily`);
                else if (designation.toLowerCase() === 'it_admin' || designation.toLowerCase() === 'it admin')
                    navigate(`/manageuser`);
                else
                    navigate(`/dashboard`);
            }
            else {
                navigate(`/ssoexception`);
            }
        }
        else {
            navigate(`/ssoexception`);
        }

    }

    return <div>Logging you in...</div>;
};

export default SsoCallback;
