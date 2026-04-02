import { Button, Form, Input, message } from "antd";
import React, { useState } from "react";
import { FaEnvelope, FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa";
import { supabase } from "../lib/supabaseClient";
import { useNavigate } from "react-router-dom";

interface SignupValues {
  username: string;
  email: string;
  password: string;
}

const Signup: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: SignupValues) => {
    setLoading(true);
    try {
      const { data } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
      });

      if (data.user) {
        await supabase.from("profiles").insert([
          {
            id: data.user.id,
            username: values.username,
          },
        ]);
      }

      message.success("Signup successful 🔥");
      navigate("/");
    } catch (err) {
      console.error(err);
      message.error("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-[#131517] flex items-center justify-center p-5 relative overflow-hidden">
      {/* Background ambient glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00FF82] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

      <div className="bg-[#FFFFFF0A] p-8 rounded-lg w-[90%] max-w-125 flex flex-col items-center relative z-10">
        <h1 className="text-2xl font-bold mb-4 text-[#00FF82]">
          Create Account
        </h1>
        <div className="w-10/12  p-6 text-white">
          <Form
            name="signup"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            layout="vertical"
          >
            {/* Username */}
            <Form.Item
              name="username"
              rules={[
                { required: true, message: "Please enter your username" },
              ]}
            >
              <Input
                prefix={
                  <FaUser
                    style={{
                      color: "#00FF82",
                      fontSize: "16px",
                      paddingRight: "8px",
                    }}
                  />
                }
                placeholder="Enter your username"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(0,255,130,0.3)",
                  color: "#fff",
                  borderRadius: "10px",
                  padding: "10px",
                }}
                className="placeholder:text-[#FFF] hover:border-[#00FF82] focus:border-[#00FF82]"
              />
            </Form.Item>

            {/* Email */}
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input
                prefix={
                  <FaEnvelope
                    style={{
                      color: "#00FF82",
                      fontSize: "16px",
                      paddingRight: "8px",
                    }}
                  />
                }
                placeholder="Enter your email"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(0,255,130,0.3)",
                  color: "#fff",
                  borderRadius: "10px",
                  padding: "10px",
                }}
                className="placeholder:text-[#FFF] hover:border-[#00FF82] focus:border-[#00FF82]"
              />
            </Form.Item>

            {/* Password */}
            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                prefix={
                  <FaLock
                    style={{
                      color: "#00FF82",
                      fontSize: "16px",
                      paddingRight: "8px",
                    }}
                  />
                }
                placeholder="Enter your password"
                iconRender={(visible) =>
                  visible ? (
                    <FaEye style={{ color: "#00FF82" }} />
                  ) : (
                    <FaEyeSlash style={{ color: "#00FF82" }} />
                  )
                }
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(0,255,130,0.4)",
                  color: "#fff",
                  borderRadius: "10px",
                  padding: "10px",
                }}
                className="placeholder:text-[#FFF] focus:shadow-[0_0_10px_#00FF82]"
              />
            </Form.Item>

            {/* Submit */}
            <Form.Item style={{ marginTop: 8 }}>
              <Button
                htmlType="submit"
                block
                loading={loading}
                disabled={loading}
                style={{
                  background: "#00FF82",
                  color: "#131517",
                  fontWeight: "bold",
                  border: "none",
                  height: "45px",
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                }}
                className="hover:shadow-[0_0_15px_#00FF82] hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </Button>
            </Form.Item>
          </Form>
          <p className="text-center text-[#9CA3AF] mt-4">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#00FF82] font-semibold hover:text-white transition-colors duration-300 hover:underline"
            >
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
