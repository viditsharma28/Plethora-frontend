import React, {useState, useEffect} from 'react';
import "./../App.css";
import { UserOutlined } from '@ant-design/icons';
import { Button, Form, Layout, Menu, Modal, Tag, theme, Input, Divider, Col, Row, Empty, message} from 'antd';
import axios from "axios";
import Drives from "./Drives"; 
import Announcements from "./Announcements";
import Registrations from "./Registrations";
import { useLocation } from "react-router-dom";
const Buffer = require('buffer').Buffer;


const getMenuItem = (key) =>{
  if(key==1) return 'Drives';
  if(key==2) return 'Registrations';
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

const setDefaultStudentDetails = () =>{
    
  const defaultDetails = {
    "name": "Student",
    "clgAgg": "0",
    "perc12th": "0",
    "liveKt": "10"
  }
  return defaultDetails;
}

const loadUserDetails = async(email, studentToken, setUserDetails) => {
  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: `http://localhost:8080/api/v1/getUserDetails?email=${email}`,
    headers: { 
      'Authorization': `Bearer ${studentToken}`
    }
  };
  
  axios.request(config)
  .then((response) => {
    setUserDetails(response.data);
  })
  .catch((error) => {
    console.log(`User details for email: ${email} could not be loaded`, error);
  });
}

const loadStudentDetails = async(email, studentToken, setStudentDetailsExists, setStudentDetails) => {
  let StudentConfig = {
    method: 'post',
    maxBodyLength: Infinity,
    url: `http://localhost:8080/api/v1/getStudentDetails?email=${email}`,
    headers: { 
      'Authorization': `Bearer ${studentToken}`
    }
  };
  await axios.request(StudentConfig)
  .then((response) => {
    if(response.data == null) {
      setStudentDetails(()=>setDefaultStudentDetails());
      setStudentDetailsExists(false);
    }
    else {
      setStudentDetails(response.data);
      setStudentDetailsExists(true);
    }
    console.log(response.data);
  })
  .catch((error) => {
    console.log(error);
  });
}

const loadCompanies = async(studentToken, setCompanies) =>{
  const CompanyConfig = {
    maxBodyLength: Infinity,
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': `Bearer ${studentToken}`
      },
  }
  const response = await axios.get('http://localhost:8080/api/v1/getAllCompanies', CompanyConfig)
  console.log(response);
  setCompanies(response.data.reverse());
}

const getRegisteredCompanyIds = (setRegisteredCompanyIds, studentId, studentToken) => {
  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: `http://localhost:8080/api/v1/getRegisteredCompanies?studentId=${studentId}`,
    headers: { 
      'Authorization': `Bearer ${studentToken}`
    }
  };

  axios.request(config)
  .then((response) => {
    console.log(JSON.stringify(response.data));
    setRegisteredCompanyIds(response.data)
  })
  .catch((error) => {
    console.log(error);
  });
}



const StudentHome = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const studentToken = searchParams.get("studentToken");
  //console.log("from student home-studentToken : ",studentToken);
  const [refreshDrives, setRefreshDrives] = useState(0)
  const [selectedMenuItem, setSelectedMenuItem] = useState('1');
  const [background, setBackground] = useState('')
  const {token: { colorBgContainer },} = theme.useToken();
  const [companies, setCompanies] = useState([]);
  const [registeredCompanies, setRegisteredCompanies] = useState([]);
  const [unRegisteredCompanies, setUnRegisteredCompanies] = useState([]);
  const [studentDetails, setStudentDetails] = useState({});
  const [userDetails, setUserDetails] = useState({});
  const [studentDetailsExists, setStudentDetailsExists] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [registeredCompanyIds, setRegisteredCompanyIds] = useState([]);
  const [driveRegistered, setDriveRegistered] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const parts = studentToken.split('.');
  const payload = JSON.parse(Buffer.from(parts[1], 'base64'));
  const email = payload.sub;
  const [form] = Form.useForm();

  const items2 = [UserOutlined].map((icon, index) => {
    const key = String(index + 1);
    return {
      key: `sub${key}`,
      icon: React.createElement(icon),
      label: `${studentDetails.name}`,
      children: new Array(3).fill(null).map((_, j) => {
        const subKey = index * 4 + j + 1;
        return {
          key: subKey,
          label: `${setAccountSubMenu(subKey)}`,
        };
      }),
    };
  });

  const onMenuItem = (key) =>{
    setSelectedMenuItem(key);  
  } 

  const submitStudentDetails = async(values) => {

    setModalLoading(true);
    const finalData = {...values, "email": email, "name": `${userDetails.firstname} ${userDetails.lastname}`}
    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'http://localhost:8080/api/v1/addStudentDetails',
      headers: { 
        'Authorization': `Bearer ${studentToken}`
      },
      data: finalData
    };

    console.log("submitting student data:",finalData)
    
    await axios.request(config)
    .then((response) => {
      messageApi.open({
        type: 'success',
        content: `${studentDetails.name}, you have Successfully Submitted your Academic Details`,
      });
    })
    .catch((error) => {
      console.log(error);
      messageApi.open({
        type: 'error',
        content: `An error occured while Submitting your Academic Details`,
      });
    });
    await loadStudentDetails(email, studentToken, setStudentDetailsExists, setStudentDetails);
    setModalLoading(false);
  }

  useEffect(() => {
    
    const loadStudentData = async () => {
      await loadUserDetails(email, studentToken, setUserDetails);
      await loadStudentDetails(email, studentToken, setStudentDetailsExists, setStudentDetails);
      loadCompanies(studentToken, setCompanies);
    };
  
    loadStudentData();
  }, []);
  
  useEffect(() => {
    if (studentDetails.id) {
      getRegisteredCompanyIds(setRegisteredCompanyIds, studentDetails.id, studentToken);
    }
  }, [studentDetails.id]);
  

  const updateCompanies = () => {

    if (driveRegistered) {
      loadCompanies(studentToken, setCompanies);
      setDriveRegistered(false);
    }

    if (companies.length > 0 ) {
      setRegisteredCompanies(companies.filter(company => registeredCompanyIds.includes(company.id)));
      setUnRegisteredCompanies(companies.filter(company => !registeredCompanyIds.includes(company.id)));
    }
  }

  useEffect(() => {
    updateCompanies();
  }, [companies, registeredCompanyIds, driveRegistered, refreshDrives]);
 
  return (<>
        {contextHolder}
        <Modal
            title="Urgent and Important"
            open={!studentDetailsExists}
            width={1000}
            footer={[]}
        >
            You have to submit your Academic Details in order to proceed in the portal. <Divider/>

            <Form
              onFinish={submitStudentDetails}
              form={form}
            >
              <Row>
                <Col span={5}>
                  <Form.Item
                    label="College"
                    name="college"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="Branch"
                      name="branch"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="Year"
                      name="year"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}> 
                  <Form.Item
                      label="Division"
                      name="division"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={5}>
                  <Form.Item
                    label="SGPA Sem 1"
                    name="sgpaSem1"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="SGPA Sem 2"
                      name="sgpaSem2"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="SGPA Sem 3"
                      name="sgpaSem3"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}> 
                  <Form.Item
                      label="SGPA Sem 4"
                      name="sgpaSem4"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={5}>
                  <Form.Item
                    label="SGPA Sem 5"
                    name="sgpaSem5"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="SGPA Sem 6"
                      name="sgpaSem6"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="SGPA Sem 7"
                      name="sgpaSem7"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}> 
                  <Form.Item
                      label="SGPA Sem 8"
                      name="sgpaSem8"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                <Col span={5}>
                  <Form.Item
                    label="% in 10th"
                    name="perc10th"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="% in 12th"
                      name="perc12th"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}>
                  <Form.Item
                      label="Active Backlogs"
                      name="liveKt"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
                <Col span={5} offset={1}> 
                  <Form.Item
                      label="Aggregate SGPA"
                      name="clgAgg"
                    >
                      <Input/>
                  </Form.Item>
                </Col>
              </Row>
              <Row>
                
                <Col offset={1}>
                <Form.Item
                    label="Mobile No."
                    name="mobileNo"
                  >
                      <Input/>
                  </Form.Item>
                </Col>
              </Row>
                <Form.Item>
                  <Button type="primary" htmlType="submit" loading={modalLoading}>Submit</Button>
                </Form.Item>
            </Form>

      </Modal>

    <Layout> 
      <Header style={{backgroundColor: "white"}}>
        <Row>
        <Col span={4} > 
        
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
            <Row>
                <Col span={12} offset={16}>
                    <Button type="primary">
                        Logout
                    </Button>
                </Col>
            </Row>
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
          ><div style={{overflow: "auto", minHeight: 280, height: 600}}>
            {selectedMenuItem === '1' && <Drives companies={unRegisteredCompanies} studentDetails={studentDetails} studentToken={studentToken} onDriveRegistered={() => setDriveRegistered(true)} refreshDrives={refreshDrives} setRefreshDrives={setRefreshDrives}/>}
            {selectedMenuItem === '2' && <Registrations companies={registeredCompanies} studentDetails={studentDetails} studentToken={studentToken}/>}
            {selectedMenuItem === '3' && <Announcements studentToken={studentToken} />}
            </div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  </>);
};
export default (StudentHome);





