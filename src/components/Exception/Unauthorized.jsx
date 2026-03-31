import { Button } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';


function Unauthorized() {
    const navigate = useNavigate();
    const handleGoToLogin = () => {
        navigate(`/`);
    };
    return (
        <div>
            <label><strong>UnAuthorized User Access</strong></label>
            <br />
            <Button variant='contained' color='success' size='small' onClick={handleGoToLogin}  >
                Go TO Login
            </Button>
        </div>
    );
}

export default Unauthorized;