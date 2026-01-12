import { useForm } from "react-hook-form";
import { useState } from "react";
import { Card, Button, Form, Alert } from "react-bootstrap";
import { BsPersonFill, BsLockFill } from "react-icons/bs";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../Api/AuthenticationApi";

const Login = () => {
  const { login } = useAuth();
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (formData) => {
    setApiError("");

    try {
      const response = await loginUser({
        username: formData.username,
        password: formData.password,
        expiresInMins: 1
      });
      login(response.data);
    } catch (error) {
      setApiError(
        error.response?.data?.message || "Invalid username or password"
      );
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Card className="shadow p-4" style={{ width: 400 }}>
        <h3 className="text-center mb-4">Login</h3>
        <p>Username: <b>emilys</b></p>
        <p>Password: <b>emilyspass</b></p>
        {apiError && <Alert variant="danger">{apiError}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)}>
          {/* Username */}
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <div className="input-group">
              <span className="input-group-text">
                <BsPersonFill />
              </span>
              <Form.Control
                placeholder="Enter username"
                {...register("username", {
                  required: "Username is required"
                })}
              />
            </div>
            {errors.username && (
              <small className="text-danger">
                {errors.username.message}
              </small>
            )}
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <div className="input-group">
              <span className="input-group-text">
                <BsLockFill />
              </span>
              <Form.Control
                type="password"
                placeholder="Enter password"
                {...register("password", {
                  required: "Password is required"
                })}
              />
            </div>
            {errors.password && (
              <small className="text-danger">
                {errors.password.message}
              </small>
            )}
          </Form.Group>

          <Button
            type="submit"
            variant="dark"
            className="w-100"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
