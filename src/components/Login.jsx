import React, { useState } from 'react';
import { useAuthProvider } from './Auth';
import { EndPoints } from './Common/EndPoints';
import axiosClient from './Common/AxiosClient';
import ITAMSnackbar from './Common/ITAMSnackbar';
import { useLocation, useNavigate, useParams } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const auth = useAuthProvider();
    const { login } = useAuthProvider();
    const [user, setUser] = useState(null);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleLogin = () => {
        const apiEndPoint = EndPoints.MANAGE_USER.GET_USER_BY_LOGINID;

        axiosClient
            .post(apiEndPoint, user)
            .then((res) => {
                if (res.data.isSuccess && res.data.isValid) {
                    login(res.data.data);
                    localStorage.setItem("userData", JSON.stringify(res.data.data));
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "success",
                    });
                    let designation = res.data.data.designation;

                    if (designation.toLowerCase() === 'admin' || designation.toLowerCase() === 'manager')
                        navigate(`/dashboard`);
                    else if (designation.toLowerCase() === 'finance_admin')
                        navigate(`/reportassetdaily`);
                    else if (designation.toLowerCase() === 'it_admin')
                        navigate(`/manageuser`);
                    else
                        navigate(`/dashboard`);
                }
                else {
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "failed",
                    });
                }
            })
            .catch((err) => {
                console.error("Insert failed", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });

    };

    const handleSSOLogin = () => {
        const apiEndPoint = EndPoints.LOGIN.SSO_LOGIN_GET_URL;

        axiosClient
            .get(apiEndPoint)
            .then((res) => {
                if (res.data.isSuccess && res.data.isValid) {
                    let ssoUrl = res.data.data;
                    //login(res.data.data);
                    // localStorage.setItem("userData", JSON.stringify(res.data.data));
                    // setSnackbar({
                    //     open: true,
                    //     message: res.data.resMsg,
                    //     severity: "success",
                    // });
                    // navigate(`/dashboard`);
                    window.location.href = ssoUrl;
                }
                else {
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "failed",
                    });
                }
            })
            .catch((err) => {
                console.error("Insert failed", err);
                setSnackbar({
                    open: true,
                    message: 'Error Occurred',
                    severity: "error",
                });
            });

    };

    return (
        <div>
            <label>
                Username: {' '}
                <input type='text' onChange={(e) => { setUser(e.target.value); }}></input>
                <button type='submit' onClick={handleLogin} >Login</button>
            </label>
            <br />
            <br />
            <br />
            <br />
            <label>
                {/* SSO - Username: {' '}
                <input type='text' onChange={(e) => { setUser(e.target.value); }}></input> */}
                <button type='submit' onClick={handleSSOLogin} >SSO Login</button>
            </label>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />
        </div>
    );
}

export default Login;