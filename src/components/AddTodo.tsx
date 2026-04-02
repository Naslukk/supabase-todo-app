// import React from "react";

import { Button, Form, Input, message } from "antd";
import { FaPlus } from "react-icons/fa";
import { useAuth } from "../context/useAuth";
import { supabase } from "../lib/supabaseClient";
import { useState } from "react";

interface TaskFormValues {
  [key: string]: string | number | boolean | undefined;
}

interface AddTodoProps {
  fetchTodos: () => void;
}

const AddTodo: React.FC<AddTodoProps> = ({ fetchTodos }) => {
  const [form] = Form.useForm();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: TaskFormValues) => {
    if (!user) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("todos").insert([
        {
          title: values.todo,
          user_id: user.id,
          is_completed: false,
        },
      ]);
      if (error) {
        message.error(error.message);
      } else {
        message.success("Todo added successfully!");
        form.resetFields();
        await fetchTodos();
      }
    } catch (err) {
      console.error(err);
      message.error("Failed to add todo");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-4/12 bg-[#FFFFFF0A] p-2 rounded-lg">
      <Form
        form={form}
        name="todo"
        layout="vertical"
        onFinish={onFinish}
        className="flex w-full gap-2 items-center"
      >
        {/* Input */}
        <Form.Item
          name="todo"
          rules={[
            {
              required: true,
              message: "Please enter your todo",
              whitespace: true,
            },
          ]}
          className="mb-0 flex-1"
        >
          <Input
            placeholder="Add a new todo..."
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

        {/* Button */}
        <Form.Item className="mb-0">
          <Button
            htmlType="submit"
            loading={loading}
            disabled={loading}
            style={{
              background: "#00FF82",
              color: "#131517",
              fontWeight: "bold",
              border: "none",
              height: "45px",
              borderRadius: "12px",
              padding: "0 20px",
              whiteSpace: "nowrap",
            }}
            className="hover:shadow-[0_0_15px_#00FF82] hover:scale-[1.02] active:scale-[0.98]"
          >
            <FaPlus className="text-xl" />
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default AddTodo;
