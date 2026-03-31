import { Button } from '@mui/material';
import React from 'react';
import { useNavigate, useSearchParams } from "react-router-dom";

function SSOException() {
    const navigate = useNavigate();
    const handleClose = () => {
        navigate(`/`);
    };

    const [searchParams] = useSearchParams();
    const resMsg = searchParams.get("resMsg");
    return (
        <div>
            <label><strong>SSO Validation</strong></label>

            <br />
            <label><strong>{resMsg}</strong></label>
            <br />
            <Button variant='contained' color='error' size='small' onClick={handleClose} sx={{ textTransform: 'none' }}>Back to Login</Button>

        </div>
    );
}

export default SSOException;