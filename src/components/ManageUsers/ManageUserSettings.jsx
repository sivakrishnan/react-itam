import React from 'react';
import { useEffect, useState } from 'react';
import { Button, InputAdornment, Box } from '@mui/material';
import TextField from '@mui/material/TextField';
import axiosClient from '../Common/AxiosClient';
import { Formik, Form } from 'formik';
import { API_STATIC_FOLDER_USERPROFILEIMAGE, EndPoints } from "../Common/EndPoints";

import * as Yup from 'yup';
import ITAMSnackbar from '../Common/ITAMSnackbar';
import { useAuthProvider } from '../Auth';

function ManageUserSettings() {

    //const { user } = useAuthProvider();
    const { user_id, login_id } = JSON.parse(localStorage.getItem("userData"));

    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const InitialData = {
        user_id: 0,
        img_name: null,
        color: null,
        email_status: null,
        report_column: null,
        asset_upload: null,
        user_since: null,
        user_last_login: null,

        status: 1,

        created_by: null,
        created_id: null,
        created_on: new Date(),
        last_update_by: null,
        last_update_id: null,
        last_update_on: new Date(),
    };

    const [initialValues, setInitialValues] = useState(InitialData);
    const [color, setColor] = useState("#4d96ff");
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const validationSchema = Yup.object({
        color: Yup.string().required('Required'),
    });

    // useEffect(() => {
    //     setFile()
    // }, []);

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchData = async () => {
        let endPoints = `${EndPoints.MANAGE_USER.GETBYID}?id=${user_id}`;
        axiosClient.post(endPoints)
            .then(async (res) => {
                console.log(res.data.data);
                // setColor(res.data.data.color ?? "#4d96ff");
                // setInitialValues(res.data.data);
                // let img_name = res.data.data.img_name;
                // setFile(`${API_STATIC_FOLDER_USERPROFILEIMAGE}/${img_name}`);

                const data = res.data.data;

                setColor(data.color ?? "#4d96ff");
                setInitialValues(data);

                if (data.img_name) {
                    const imageUrl = `${API_STATIC_FOLDER_USERPROFILEIMAGE}/${data.img_name}`;
                    setPreview(imageUrl);
                }
            })
            .catch((err) => console.error(err));
    };

    const urlToFile = async (url, fileName) => {
        const response = await fetch(url);
        const blob = await response.blob();

        return new File([blob], fileName, {
            type: blob.type,
        });
    };

    const onSubmit = (values, { resetForm }) => {
        const formData = new FormData();
        if (file)
            formData.append("file", file);
        formData.append("color", color);
        let endPoints = `${EndPoints.MANAGE_USER.UPDATE_PROFILE}?id=${user_id}`;
        axiosClient
            .post(endPoints, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })
            .then((res) => {
                if (res.data.isSuccess) {
                    fetchData();
                    setSnackbar({
                        open: true,
                        message: res.data.resMsg,
                        severity: "success",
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

    const HandleSetColor = (value) => {
        setColor(value);
        setInitialValues({ ...initialValues, color: value });
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        if (!selectedFile.type.startsWith("image/")) {
            alert("Only image files allowed");
            return;
        }

        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
    };
    return (
        <div>

            <Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={onSubmit}>
                {
                    (formik) => {
                        return (


                            <Form>
                                {/* <img
                                    src={`${API_STATIC_FOLDER_USERPROFILEIMAGE}/${formik.values.img_name}`}
                                    alt="asset"
                                    width={250} height={250}
                                />
                                <br />
                                <br /> */}


                                <Button variant="contained" component="label" sx={{ textTransform: 'none' }}>
                                    Upload Image
                                    <input hidden type="file" accept="image/*" onChange={handleFileChange} />
                                </Button>

                                {preview && (
                                    <Box mt={2}>
                                        <img src={preview} alt="preview" width={150} height={150} />
                                    </Box>
                                )}


                                <TextField
                                    label="Theme Color"
                                    value={color}
                                    onChange={(e) => HandleSetColor(e.target.value)}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <input
                                                    type="color"
                                                    value={color}
                                                    onChange={(e) => HandleSetColor(e.target.value)}
                                                    style={{ width: 36, height: 36, border: "none", padding: 0, background: "transparent" }}
                                                    aria-label="Choose color"
                                                />
                                            </InputAdornment>
                                        ),
                                    }}
                                    sx={{ width: 260 }}
                                />
                                <br />
                                <br />
                                <Button type="submit" variant='contained' color='primary' size='small' sx={{ textTransform: 'none' }} disabled={!formik.isValid}>
                                    {selectedRow ? "Update" : "Submit"}
                                </Button>

                            </Form>
                        );
                    }
                }
            </Formik>
            <ITAMSnackbar open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={handleSnackbarClose} />

        </div>
    );
}

export default ManageUserSettings;