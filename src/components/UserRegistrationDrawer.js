import { PlusOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Drawer, Form, Input, Row, Select, Space, message } from 'antd';
import { useState } from 'react';
import axios from 'axios';
const { Option } = Select;

const UserRegistrationDrawer = (props) => {
  const [messageApi, contextHolder] = message.useMessage();

  const register = async(values) => {
    let data = JSON.stringify(values);

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'http://localhost:8080/api/v1/auth/register',
      headers: { 
        'Content-Type': 'application/json'
      },
      data : data
    };
    
    await axios.request(config)
    .then((response) => {
      props.setOpen(false);
      messageApi.open({
        type: 'success',
        content: "Regsiteration Successful! You may Login With Your New Credentials.",
      });
    })
    .catch((error) => {
      console.log(error);
      props.setOpen(false);
      messageApi.open({
        type: 'error',
        content: "Some error occured while registering!",
      });
    });


  }

  const [form] = Form.useForm();

  const onClose = () => {
    props.setOpen(false);
  };
  return (
    <>
      <Drawer
        title="Create a new account"
        width={750}
        onClose={onClose}
        open={props.open}
        bodyStyle={{
          paddingBottom: 80,
        }}
       
      >
        <Form 
          form={form}
          onFinish={register}
          layout="vertical" 
          hideRequiredMark
        > {contextHolder}
        <Row>
          <Col span={12}>

          
          <Form.Item
            name="firstname"
            label="First Name"
            rules={[
              {
                required: true,
                message: 'Please input your First Name!',
              },
            ]}
          >
            <Input placeholder="Enter your First Name" />
          </Form.Item>

          <Form.Item
            name="lastname"
            label="Last Name"
            rules={[
              {
                required: true,
                message: 'Please input your Last Name!',
              },
            ]}
          >
            <Input placeholder="Enter your Last Name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="E-mail"
            rules={[
              {
                type: 'email',
                message: 'The input is not valid E-mail!',
              },
              {
                required: true,
                message: 'Please input your E-mail!',
              },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              {
                required: true,
                message: 'Please input your password!',
              },
            ]}
            hasFeedback
          >
            <Input.Password placeholder='Enter your password'/>
          </Form.Item>

          <Form.Item
            name="confirm"
            label="Confirm Password"
            dependencies={['password']}
            hasFeedback
            rules={[
              {
                required: true,
                message: 'Please confirm your password!',
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('The two passwords that you entered do not match!'));
                },
              }),
            ]}
          >
            <Input.Password placeholder='Re-enter your password'/>
          </Form.Item>

          <Form.Item>
          <Space>
            <Button onClick={onClose}>Cancel</Button>
            <Button  type="primary" htmlType="submit" >
              Submit
            </Button>
          </Space>
          </Form.Item>
          
        </Col>
        </Row>  
        </Form>
      </Drawer>
    </>
  );
}

export default UserRegistrationDrawer;