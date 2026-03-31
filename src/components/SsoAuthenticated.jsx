import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { EndPoints } from "./Common/EndPoints";
import { useAuthProvider } from "./Auth";


const SsoAuthenticated = () => {

    const [searchParams] = useSearchParams();
    const { login } = useAuthProvider();
    const navigate = useNavigate();

    useEffect(() => {

        const code = searchParams.get("code");
        const sessionState = searchParams.get("session_state");
        console.log('code---->', code);
        if (code) {
            const apiEndPoint = EndPoints.LOGIN.SSO_AUTHENDICATE;
            axios.post(`${apiEndPoint}?code=${code}&session_state=${sessionState}`)
                .then(res => {
                    //console.log("SSO Success", res.data);
                    if (res.data?.isSuccess) {
                        if (res.data?.isValid) {
                            login(res.data?.data);
                            localStorage.setItem("userData", JSON.stringify(res.data?.data));
                            console.log('decodedParam.Data.designation', res.data?.data);
                            // navigate(`/dashboard`);
                            let designation = res.data?.data.designation;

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
                           let error= res.data?.resMsg;
                            console.log('');
                            navigate(`/ssoexception?resMsg=${error}`);
                        }
                    }
                    else {
                        navigate(`/ssoexception?resMsg=SSO Exception`);
                    }
                })
                .catch(err => {
                    console.error(err);
                });
        }

    }, []);

    return <div>Authenticating...</div>;
};

export default SsoAuthenticated;