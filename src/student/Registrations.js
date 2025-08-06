import { useState, useEffect } from 'react';
import React from 'react';
import axios from 'axios';
import { Space, Tag, Row, Col, Button, Card, Modal, message, Divider, Skeleton, Empty, Steps } from 'antd';

const Registrations = (props) =>{
    const [CompanyModalOpen, setCompanyModalOpen] = useState(false);
    const [CompanyModalLoading, setCompanyModalLoading] = useState(false);
    const [progressModalOpen, setProgressModalOpen] = useState(false);
    const [currentCompany ,setCurrentCompany] = useState({});

    const handleCancel = () => {
      setCompanyModalOpen(false);
      setProgressModalOpen(false);
    };

    useEffect(()=>{
    },[])
  
    if(props.companies.length === 0) {
      return <Empty description="No registered companies" />;
    }

    return (
      <> 
    {props.companies.length > 0 ? <div>

    <Modal
      title=""
      open={progressModalOpen}
      onCancel={handleCancel}
      width={1000}
      footer={[
        <Button key="cancel" ghost type="primary" onClick={handleCancel}>
        Close
      </Button>
      ]}
    >
        <h2>Progress in Drive ({currentCompany.name}) </h2><br/>
        <p style={{marginRight: "30px"}}>
        <Steps
          current={1}
          status={""}
          items={[
            {
              title: 'Registration',
              description: ""
              ,
            },
            {
              title: 'Presentation',
              description: "",
            },
            {
              title: 'Aptitude Test',
              description: ""
              ,
            },
            {
              title: 'GD',
              description: ""
              ,
            },
            {
              title: 'PI',
              description: "",
            },
          ]}
        />
        </p><br/><br/>
    </Modal>

    <Modal
        title=""
        open={CompanyModalOpen}
        confirmLoading={CompanyModalLoading}
        onCancel={handleCancel}
        width={1000}
        footer={[
            <Button key="cancel" ghost type="primary" onClick={handleCancel}>
            Close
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

     

      { props.companies.map( company=>(<div key={company.id}> 
            <Card
            title={company.role}
            bordered={true}
            style={{
              maxWidth: 1000,
            }}
            extra={
              <Space>
                <Tag color='cyan'>Registered</Tag>
                <Button type="link" size="small" onClick={()=>{setCompanyModalOpen(true); setCurrentCompany(company);}}> View </Button>
                <Button type="link" size="small" onClick={()=>{setProgressModalOpen(true); setCurrentCompany(company)}}> Progress </Button>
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
        
            </Card><br></br><br></br>
            </div>
        ))}

      </div>: <Card style={{marginBottom:"30px"}}><Skeleton active paragraph={{ rows: 4 }}/></Card>}
      </>
    );
  }

  export default Registrations;