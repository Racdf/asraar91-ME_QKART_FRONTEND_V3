import { Button, CircularProgress, Stack, TextField } from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import { useSnackbar } from "notistack";
import {useHistory, Link} from "react-router-dom";
import React, { useState } from "react";
import { config } from "../App";
import Footer from "./Footer";
import Header from "./Header";
import "./Register.css";

const Register = () => {
  const history = useHistory();
  const { enqueueSnackbar } = useSnackbar();
  const [data, setData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const[loading, setLoading] = useState(false);
  // TODO: CRIO_TASK_MODULE_REGISTER - Implement the register function
  /**
   * Definition for register handler
   * - Function to be called when the user clicks on the register button or submits the register form
   *
   * @param {{ username: string, password: string, confirmPassword: string }} formData
   *  Object with values of username, password and confirm password user entered to register
   *
   * API endpoint - "POST /auth/register"
   *
   * Example for successful response from backend for the API call:
   * HTTP 201
   * {
   *      "success": true,
   * }
   *
   * Example for failed response from backend for the API call:
   * HTTP 400
   * {
   *      "success": false,
   *      "message": "Username is already taken"
   * }
   */
  const register = async (formData) => {
    setLoading(true); 
    const postData = {
      username: formData.username,
      password: formData.password,
    };
    if(validateInput(formData)){
    try {
      const response = await axios.post(
        `${config.endpoint}/auth/register`,
        postData
      );
      console.log(response);
      if (response.data.success) {
        enqueueSnackbar("Success", { variant: "success" });
      }
      setLoading(false);
      history.push('/login')
      return response;
    } catch (err) {
      setLoading(false);
      if (err.response) {
        enqueueSnackbar(err.response.data.message, { variant: "error" });
        console.log(err.response);
      } else {
        enqueueSnackbar("Error :" + err.message, { variant: "error" });
      }
    }
  }
    setData({
      username: "",
      password: "",
      confirmPassword: "",
    });
  };

  // TODO: CRIO_TASK_MODULE_REGISTER - Implement user input validation logic
  /**
   * Validate the input values so that any bad or illegal values are not passed to the backend.
   *
   * @param {{ username: string, password: string, confirmPassword: string }} data
   *  Object with values of username, password and confirm password user entered to register
   *
   * @returns {boolean}
   *    Whether validation has passed or not
   *
   * Return false if any validation condition fails, otherwise return true.
   * (NOTE: The error messages to be shown for each of these cases, are given with them)
   * -    Check that username field is not an empty value - "Username is a required field"
   * -    Check that username field is not less than 6 characters in length - "Username must be at least 6 characters"
   * -    Check that password field is not an empty value - "Password is a required field"
   * -    Check that password field is not less than 6 characters in length - "Password must be at least 6 characters"
   * -    Check that confirmPassword field has the same value as password field - Passwords do not match
   */
  const validateInput = (data) => {
    if (data.username.length === 0) {
      enqueueSnackbar("Username is a required field",{variant : 'warning'});
      return false
    }
    else if(data.username.length < 6){
      enqueueSnackbar("Username must be at least 6 characters",{variant : 'warning'})
      return false
    }
    else if(data.password.length === 0){
      enqueueSnackbar("Password is a required field",{variant : 'warning'})
      return false
    }
    else if(data.password.length < 6){
      enqueueSnackbar("Password must be at least 6 characters",{variant : 'warning'})
      return false
    }
    else if(data.password !== data.confirmPassword){
      enqueueSnackbar("Passwords do not match",{variant : 'warning'})
      return false
    }
    else{
      return true;
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      minHeight="100vh"
    >
      <Header hasHiddenAuthButtons />
      <Box className="content">
        <Stack spacing={2} className="form">
          <h2 className="title">Register</h2>
          <TextField
            id="username"
            label="Username"
            variant="outlined"
            title="Username"
            name="username"
            value={data.username}
            onChange={(e) => setData({ ...data, username: e.target.value })}
            placeholder="Enter Username"
            fullWidth
          />
          <TextField
            id="password"
            variant="outlined"
            label="Password"
            name="password"
            type="password"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            helperText="Password must be atleast 6 characters length"
            fullWidth
          />
          <TextField
            id="confirmPassword"
            variant="outlined"
            label="Confirm Password"
            name="confirmPassword"
            value={data.confirmPassword}
            onChange={(e) =>
              setData({ ...data, confirmPassword: e.target.value })
            }
            type="password"
            fullWidth
          />
          {loading ? (<Box display="flex" justify-content="center" alignItems="center">
            <CircularProgress size={25} color="primary"></CircularProgress>
          </Box>) :
          (<Button
            className="button"
            variant="contained"
            onClick={() => register(data)}
          >
            Register Now
          </Button>) }
          
          <p className="secondary-action">
            Already have an account?{" "}
            <Link className="link" to="/login">
              Login here
            </Link>
          </p>
        </Stack>
      </Box>
      <Footer />
    </Box>
  );
};

export default Register;
