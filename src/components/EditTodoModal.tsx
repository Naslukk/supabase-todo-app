import { Modal, Form, Input } from "antd";
import React from "react";

interface Task {
  id: string;
  title: string;
  is_completed: boolean;
  created_at: string;
}

interface EditTodoModalProps {
  open: boolean;
  task: Task | null;
  onSave: (newTitle: string) => void;
  onCancel: () => void;
  loading?: boolean;
}

const EditTodoModal: React.FC<EditTodoModalProps> = ({
  open,
  task,
  onSave,
  onCancel,
  loading = false,
}) => {
  const [form] = Form.useForm();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onSave(values.title.trim());
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  React.useEffect(() => {
    if (open && task) {
      form.setFieldValue("title", task.title);
    }
  }, [open, task, form]);

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <>
      <Modal
        title="Edit Todo"
        open={open}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Save"
        cancelText="Cancel"
        confirmLoading={loading}
        okButtonProps={{
          style: {
            background: "#00FF82",
            color: "#131517",
            fontWeight: "bold",
            border: "none",
            height: "36px",
            borderRadius: "6px",
          },
        }}
        cancelButtonProps={{
          style: {
            background: "rgba(255,255,255,0.1)",
            color: "#00FF82",
            border: "1px solid rgba(0,255,130,0.3)",
            height: "36px",
            borderRadius: "6px",
          },
        }}
        centered
        modalRender={(modal) => (
          <div className="bg-[#131517] rounded-lg">{modal}</div>
        )}
      >
        <Form form={form} layout="vertical" autoComplete="off">
          <Form.Item
            name="title"
            rules={[
              {
                required: true,
                message: "Please enter a todo title",
                whitespace: true,
              },
              {
                min: 1,
                message: "Title must be at least 1 character",
              },
            ]}
            label={<span style={{ fontWeight: "500" }}>Todo Title</span>}
          >
            <Input
              placeholder="Enter todo title"
              size="large"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(0,255,130,0.3)",
                // color: "#fff",
                borderRadius: "8px",
                fontSize: "14px",
                padding: "8px 12px",
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleOk();
                }
              }}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default EditTodoModal;
