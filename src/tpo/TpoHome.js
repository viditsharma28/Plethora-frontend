import "./../App.css"
import axios from "axios";
import { UserOutlined } from '@ant-design/icons';
import { Button, Layout, Menu, theme } from 'antd';
import React, { useEffect } from 'react';
import { useState } from "react";
import { Space, Table, Card, Col, Row, Image } from 'antd';
import { useNavigate } from "react-router-dom";
import Drives from "./Drives";
import Announcements from "./Announcements";
import Students from "./Students";
import AddDrive from "./AddDrive";


const getMenuItem = (key) =>{
  if(key==1) return 'Drives';
  if(key==2) return 'Students';
  if(key==3) return 'Announcements';
}

const setAccountSubMenu = (key) =>{
  if(key==1) return 'View Details';
  if(key==2) return 'Change Password';
  if(key==3) return 'Logout';
}

const { Header, Content, Sider } = Layout;
const items1 = ['1', '2', '3'].map((key) => ({
  key,
  label: `${getMenuItem(key)}`,
}));

const items2 = [UserOutlined].map((icon, index) => {
  const key = String(index + 1);
  return {
    key: `sub${key}`,
    icon: React.createElement(icon),
    label: `TPO`,
    children: new Array(3).fill(null).map((_, j) => {
      const subKey = index * 4 + j + 1;
      return {
        key: subKey,
        label: `${setAccountSubMenu(subKey)}`,
      };
    }),
  };
});

const gelAllStudents = async(token, setStudents) => { 

  let config = {
    method: 'get',
    maxBodyLength: Infinity,
    url: 'http://localhost:8080/api/v1/getAllStudents',
    headers: { 
      'Authorization': `Bearer ${token}`
    }
  };
  
  await axios.request(config)
  .then((response) => {
    console.log((response.data));
    setStudents(response.data);
  })
  .catch((error) => {
    console.log(error);
  });

}


const TpoHome = () => {
  const [students, setStudents] = useState([]);
  const [AddDriveModalOpen, setAddDriveModalOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('1');
  const [background, setBackground] = useState('');
  const [refreshDrives, setRefreshDrives] = useState(0)
  const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ4eXpAZ21haWwuY29tIiwiaWF0IjoxNzE2MTA3Nzc4LCJleHAiOjE3MTYxOTQxNzh9.tm2HGhU0zZ9Y7-lWRmBnSn4iW2fZBVzxlufyC2a5ImA";

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const onMenuItem = (key) =>{
    setSelectedMenuItem(key);  
  } 
  
  useEffect(()=>{
    gelAllStudents(token, setStudents);
  }, [])
 
  return (<>

      <AddDrive token={token} isOpen={AddDriveModalOpen} setIsOpen={setAddDriveModalOpen} refreshDrives={refreshDrives} setRefreshDrives={setRefreshDrives}/>

    <Layout style={{position: "relative"}}> 
      <Header style={{backgroundColor: "white", zIndex: "2" }}>
        <Row>
        <Col span={4}> 
            <div style={{paddingTop: "8px"}}>
                <img src="/images/logo.png" width={120}/>
            </div>
        </Col>
        <Col span={16}>
            <Menu 
            theme="light" 
            mode="horizontal" 
            defaultSelectedKeys={['1']} 
            items={items1} 
            onClick={(e) => onMenuItem(e.key)}
            />
        </Col>
        <Col span={4}>
           <Space>
              {selectedMenuItem === '1' &&<Button onClick={()=>setAddDriveModalOpen(true)} type='primary'>Add Drive +</Button>}
                <div style={{float: "right"}}>
                    <Button   style={{display: "inline"}} ghost type="primary">
                        Logout
                    </Button>
                </div>
            </Space>  
        </Col>
        </Row>
      </Header>
      <Layout>
        <Sider
          width={200}
          style={{
            background: colorBgContainer,
          }}
        >
          <Menu
          
            mode="inline"
            theme="light"
            defaultSelectedKeys={['1']}
            defaultOpenKeys={['sub1']}
            style={{
              height: '100%',
              borderRight: 0,
              
            }}
            items={items2}
          />
        </Sider>
        <Layout
          style={{
            padding: '0 24px 24px',
          }}
        >
          <Content
            style={{
              padding: 24,
              marginTop: 24,
              minHeight: 280,
              background: background,
              
            }}
          >
            <div style={{overflow: "auto", minHeight: 280, height: 600}}>
              {selectedMenuItem === '1' && <Drives students={students} token={token} refreshDrives={refreshDrives} setRefreshDrives={setRefreshDrives}/>}
              {selectedMenuItem === '2' && <Students students={students}/>}
              {selectedMenuItem === '3' && <Announcements/>}
            </div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  </>);
};
export default (TpoHome);





