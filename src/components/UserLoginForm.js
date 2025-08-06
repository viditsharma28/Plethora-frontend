import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input, message } from 'antd';
import qs from 'qs'
import { Link, useNavigate } from 'react-router-dom';
import './../App.css';
import axios from 'axios';
import { useState } from 'react';
import UserRegistrationDrawer from './UserRegistrationDrawer';


const UserLoginForm = () => {
    const navigate = useNavigate();
    const [messageApi, contextHolder] = message.useMessage();
    const [openRDrawer, setOpenRDrawer] = useState(false);

    const LoginError = () => {
      messageApi.open({
        type: 'error',
        content: "Credentials don't match!",
      });
    };

    const handleLogin = async(values) => {
      
      let data = JSON.stringify(values);
      
      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'http://localhost:8080/api/v1/auth/authenticate',
        headers: { 
          'Content-Type': 'application/json'
        },
        data : data
      };
      
      axios.request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        navigate(`/student?studentToken=${response.data.token}`);
      })
      .catch((error) => {
        console.log(error);
        LoginError();
      });
    };
    
    return (<>
      <UserRegistrationDrawer open={openRDrawer} setOpen={setOpenRDrawer}/>
      <Form
        name="normal_login"
        className="login-form"
        initialValues={{
          remember: true,
        }}
        onFinish={handleLogin}
      > {contextHolder}
        <Form.Item
          name="email"
          rules={[
            {
              required: true,
              message: 'Please input your Email!',
            },
          ]}
        >
          <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="Email" />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[
            {
              required: true,
              message: 'Please input your Password!',
            },
          ]}
        >
          <Input
            prefix={<LockOutlined className="site-form-item-icon" />}
            type="password"
            placeholder="Password"
          />
        </Form.Item>
        <Form.Item style={{textAlign: "center"}}>
          <Link to="/student">
            Forgot password
          </Link>
        </Form.Item>
  
        <Form.Item style={{textAlign: "center"}}>
          <Button 
            type="primary" 
            htmlType="submit" 
            className="login-form-button"
          >
            Log in
          </Button>
          <br></br>
          Or 
          <br></br>
          <Button 
            type='link'
            onClick={()=>setOpenRDrawer(true)}
            >register now!</Button>
        </Form.Item>
      </Form>
      </>);
  };
  export default UserLoginForm;
