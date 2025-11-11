import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link,useNavigate } from "react-router-dom";
import { endPoints}from "../../../../api/endPoints/endPoints";
import AxiosInstance from "../../../../api/axios/axios";
const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "password must be at least 6 characters")
    .max(20, "password cannot exceed 20 characters")
    .required("password is required"),
});

export default function Login() {
  const navigate = useNavigate();
  const {
    register, //onchange
    handleSubmit, //onclick
    formState: { errors }, //error handling
  } = useForm({
    resolver: yupResolver(schema),
  }); //create relation between schema and useform

  const handleClick = async(data) => {
   let loginData={
    email:data.email,
    password:data.password
   }
  
  try {
    const response = await AxiosInstance.post(
      endPoints.auth.sign_in,
      loginData
    );
    if (response.data.status === true) {
      alert(response.data.message);
    } else {
      alert(response.data.message);
    }
  } catch (error) {
    console.log("error");
  }
};
  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit(handleClick)}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          style={{ marginBottom: "10px", marginLeft: "10px" }}
        />
        {errors.email && (
          <span
            style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
          >
            {errors.email.message}
          </span>
        )}{" "}
        <br />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          {...register("password")}
          style={{ marginBottom: "10px", marginLeft: "10px" }}
        />
        {errors.password && (
          <span
            style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
          >
            {errors.password.message}
          </span>
        )}
        <br />
        <input type="submit" value={"Login"} />
        <p>
          {" "}
          Don't have an Account?{" "}
          {/* <button type="button" onClick={() => navigate("/auth/register")}> */}
          <Link to="/auth/register">Create an Account</Link> <br/>
          
          {/* </button> */}
        </p>
      </form>
    </>
  );

}