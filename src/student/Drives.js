import { useState, useEffect } from 'react';
import React from 'react';
import axios from 'axios';
import { Space, Tag, Row, Col, Button, Card, Modal, message, Divider } from 'antd';

const Drives = (props) =>{

    const [CompanyModalOpen, setCompanyModalOpen] = useState(false);
    const [CompanyModalLoading, setCompanyModalLoading] = useState(false);
    const [currentCompany ,setCurrentCompany] = useState({});
    const [driveRegisterButton, setDriveRegisterButton] = useState();
    const [currentDateTime, setCurrentDateTime] = useState();
    const [messageApi, contextHolder] = message.useMessage();


    const setEligibilityTagColor = (eligibility) => {
      if (eligibility == "Eligible") return "blue";
      return "gold";
    }

    const setDriveStatusColor = (status) => {
      if (status == "Open") return "green";
      return "magenta"
    }
    
    const studentEligibility = (c, s) => {
      if(
          Number(c.minClgAgg) <= Number(s.clgAgg) &&
          Number(c.minClgAgg) <= Number(s.perc12th) &&
          Number(c.minActiveKt) >= Number(s.liveKt)       
      ) return "Eligible";

      return "Not Eligible";
    }

    const driveStatus = (driveClosingTime) => {
      //const currentDateTime = new Date().toISOString().slice(0, 19);
      const fetchedDateTime = new Date(driveClosingTime);

      if (new Date(currentDateTime).getTime() < new Date(fetchedDateTime).getTime()) {
        return "Open";
      }
      return "Closed";
    }

    const setDriveRegisterButtonSetter = (eligibility, status) => {
      if (eligibility == "Eligible" && status == "Open") setDriveRegisterButton(true);
      else setDriveRegisterButton(false);
    }

    const handleRegister = async(studentDetails, currentCompany, refreshDrives, setRefreshDrives) => {
        setCompanyModalLoading(true);

        let data = JSON.stringify({
          "registrationDate": new Date().toISOString().slice(0, 19),
          "companyId": currentCompany.id,
          "studentId": studentDetails.id
        });
        
        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: 'http://localhost:8080/api/v1/addRegistration',
          headers: { 
            'Content-Type': 'application/json', 
            'Authorization': `Bearer ${props.studentToken}`
          },
          data : data
        };
      
        setTimeout(() => {
          setCompanyModalLoading(false);
        }, 3000);
        
        await axios.request(config)
        .then((response) => {
          console.log(JSON.stringify(response.data));
          setCompanyModalOpen(false);
          messageApi.open({
            type: 'success',
            content: `Congratulations ${studentDetails.name}, you have Successfully Registered for ${currentCompany.name} Drive`,
          });
          props.onDriveRegistered();
        })
        .catch((error) => {
          console.log(error);
          setCompanyModalOpen(false);
          messageApi.open({
            type: 'error',
            content: `Sorry ${studentDetails.name} an Error Occured While Registering for ${currentCompany.name}`
          });
        });

        setRefreshDrives(++refreshDrives); // redundant
        
    };

    const handleCancel = () => {
      setCompanyModalOpen(false);
    };

    

    useEffect(() => {
      let interval;
      const timeout = setTimeout(() => {
        interval = setInterval(() => {
          setCurrentDateTime(new Date().toISOString().slice(0, 19));
        }, 1000);
      }, []);
      
    
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }, []);
  
    return (
      <>
    {contextHolder}
    <Modal
        title=""
        open={CompanyModalOpen}
        confirmLoading={CompanyModalLoading}
        onCancel={handleCancel}
        width={1000}
        footer={[
            <Button key="cancel" ghost type="primary" onClick={handleCancel}>
            Cancel
          </Button>,

            driveRegisterButton && <Button key="ok" type="primary" loading={CompanyModalLoading} onClick={()=>{handleRegister(props.studentDetails, currentCompany, props.refreshDrives, props.setRefreshDrives); setCompanyModalLoading(true)}}>
            Register
            </Button>
        ]}
      >
        <h2>Company Requirements ({currentCompany.name})</h2>
        <p>
            <b>Branches: </b>Comp, IT, Entc<br></br>
            <b>12th: </b>{currentCompany.min12thPerc}% or above<br></br>
            <b>College Aggregate: </b>{currentCompany.minClgAgg} SGPA or above<br></br>
            <b>Active BackLogs: </b>{currentCompany.minActiveKt != `0` ? `${currentCompany.minActiveKt} or less` : currentCompany.minActiveKt}<br></br>
            <b>Description: </b><br></br>{currentCompany.description}<br></br>
        </p>
        <Divider/>
        <h2>Document</h2>
        <p>
            Not Available
        </p>

        
    </Modal>

     

      { props.companies.map( company =>(<div key={company.id}>
        
        <div>
            <Card
            title={company.role}
            bordered={true}
            style={{
              maxWidth: 1000,
            }}
            extra={
              <Space>
                <Tag color={setDriveStatusColor(driveStatus(company.driveClosingTime))}>{driveStatus(company.driveClosingTime)}</Tag>
                <Tag color={setEligibilityTagColor(studentEligibility(company, props.studentDetails))}>{studentEligibility(company, props.studentDetails)}</Tag>
                <Button type="link" size="small" onClick={()=>{
                  setCompanyModalOpen(true); 
                  setCurrentCompany(company); 
                  setDriveRegisterButtonSetter(
                      studentEligibility(company, props.studentDetails), 
                      driveStatus(company.driveClosingTime)
                    )
                    }}> View </Button>
              </Space>
            }
            >

              <h3>{company.name}</h3>
              <p></p>
              <Row justify="space-evenly">
                <Col span={4}>
                    <img alt='company' src="/images/defaultCompany.png" width={80}/>
                </Col>
                <Col span={20}>
                    <Row justify="space-evenly">
                        <Col span={8}>CTC</Col>
                        <Col span={8}>Location</Col>
                        <Col span={8}>Type</Col>
                    </Row>
                    <Row justify="space-evenly">
                        <Col span={8}><h4>{company.ctc}</h4></Col>
                        <Col span={8}><h4>{company.location}</h4></Col>
                        <Col span={8}><h4>{company.type}</h4></Col>
                    </Row>
                </Col>
              </Row>
        
            </Card><br></br><br></br></div> </div>
        ))}


      </>
    );
  }

  export default Drives;