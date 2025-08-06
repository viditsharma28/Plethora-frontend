import React, { useState, useEffect } from 'react';
import { Space, Row, Col, Button, Card, Modal, Divider, Select, Progress, Radio, message } from 'antd';
import {CSVLink} from 'react-csv';
import axios from 'axios';


const handleDriveDelete = (token, currentCompany, setRefreshDrives, refreshDrives, messageApi, setDeleteModalOpen) => {

  let deletedCompanyName = currentCompany.name;
  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: `http://localhost:8080/api/v1/deleteCompany?companyId=${currentCompany.id}`,
    headers: { 
      'Authorization': `Bearer ${token}`
    }
  };
  
  axios.request(config)
  .then((response) => {
    console.log(JSON.stringify(response.data));
    setDeleteModalOpen(false);
    messageApi.open({
      type: 'success',
      content: ` Successfully Deleted ${deletedCompanyName} Drive!`,
    });
  })
  .catch((error) => {
    console.log(error);
    messageApi.open({
      type: 'error',
      content: ` Couldn't delete ${deletedCompanyName} Drive!`,
    });
  });
  setRefreshDrives(++refreshDrives);

}

const defineEligibleStudents = (students, currentCompany, setEligibleStudentsCount, setEligibleStudents, setEligibleStudentIds) => {
      console.log("current company from defineEligibleStudents", currentCompany);
      const filteredStudents = students.filter(student => {
        const minClgAgg = Number(currentCompany.minClgAgg);
        const minActiveKt = Number(currentCompany.minActiveKt);
        const studentClgAgg = Number(student.clgAgg);
        const studentPerc12th = Number(student.perc12th);
        const studentLiveKt = Number(student.liveKt);
  
        return (
          minClgAgg <= studentClgAgg &&
          minClgAgg <= studentPerc12th &&
          minActiveKt >= studentLiveKt
        );
      });

      setEligibleStudents(filteredStudents);
      setEligibleStudentIds(filteredStudents.map(item => item.id));
      setEligibleStudentsCount(filteredStudents.length);
}


const getStudentIdsbyCompanyId = async(companyId, token, setCount, setStudentIds) => {
      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: `http://localhost:8080/api/v1/getRegisteredStudentIds?companyId=${companyId}`,
        headers: {
          'Authorization': `Bearer ${token}`
        }
      };
      
      axios.request(config)
      .then((response) => {
        console.log("data from api", JSON.stringify(response.data));
        setStudentIds(response.data);
        setCount(response.data.length);

      })
      .catch((error) => {
        console.log(error);
        return;
      });

}


const Drives = (props) =>{

    const [CompanyModalOpen, setCompanyModalOpen] = useState(false);
    const [StatisticsModalOpen, setStatisticsModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [ModalLoading, setModalLoading] = useState(false);
    const [selected, setSelected] = useState('All Depts.')
    const [regOrElig, SetRegOrElig] = useState('Registered');
    const [eligibleStudentsCount, setEligibleStudentsCount] = useState(0);
    const [eligibleStudents, setEligibleStudents] = useState([]);
    const [eligibleStudentIds, setEligibleStudentIds] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [currentCompany, setCurrentCompany] = useState({name: " "});
    const [registeredStudentIds, setRegisteredStudentIds] = useState([]);
    const [registeredStudentsCount, setRegisteredStudentsCount] = useState(0);
    const [messageApi, contextHolder] = message.useMessage();
    const allStudentCount = props.students.length;

    const onRegOrEligChange = ({ target: { value } }) => {
      SetRegOrElig(value);
    }

      const handleCancel = () => {
        setCompanyModalOpen(false);
        setStatisticsModalOpen(false);
        setDeleteModalOpen(false);
      };

      const handleEligibleChange = (e) => {
        
      }

      const handleSelectedChange = (e) => {
        setSelected(e);
      }

      const token = props.token;
      const config = {
        maxBodyLength: Infinity,
          headers: { 
            'Content-Type': 'application/json', 
            'Authorization': `Bearer ${token}`
          },
      }
    
      const loadCompanies = async() =>{
          const response = await axios.get('http://localhost:8080/api/v1/getAllCompanies', config)
          console.log(response);
          setCompanies(response.data.reverse());
      }

      useEffect(()=>{
        loadCompanies();
        if(currentCompany && currentCompany.id){
          getStudentIdsbyCompanyId(currentCompany.id, token, setRegisteredStudentsCount, setRegisteredStudentIds);
          defineEligibleStudents(props.students, currentCompany, setEligibleStudentsCount, setEligibleStudents, setEligibleStudentIds);
        }
      },[(currentCompany && currentCompany.id), props.refreshDrives])

  
    return (
      <>{contextHolder}

      <Modal title={`Delete ${currentCompany.name} Drive`} open={deleteModalOpen}  onCancel={handleCancel}
        footer = {[
          <Button type='primary' 
          onClick={()=>{handleDriveDelete(token, currentCompany, props.setRefreshDrives, props.refreshDrives, messageApi, setDeleteModalOpen)}}>
            Delete
          </Button>
        ]}
      >
        Are you sure you Want to delete this Drive ?
      </Modal>

    <Modal
        title=""
        open={CompanyModalOpen}
        onOk={handleCancel}
        confirmLoading={ModalLoading}
        onCancel={handleCancel}
        width={1000}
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

    <Modal
        title=""
        open={StatisticsModalOpen}
        onOk={handleCancel}
        confirmLoading={ModalLoading}
        onCancel={handleCancel}
        width={1000}
        footer={[
          <div style={{float: "left"}}>
            <Radio.Group options={[{label: 'Registered', value: 'Registered'}, {label: 'Eligible', value: 'Eligible'}]} onChange={onRegOrEligChange} value={regOrElig} optionType="button" />
          </div>
          ,
           <Button key="cancel" ghost type="primary" onClick={handleCancel}>
                Cancel
           </Button>,
           
           <Button key="ok" type="primary" onClick={()=>console.log("exported")}>
                <CSVLink 
                    data={
                        (regOrElig == "Registered" ? (
                          props.students.filter(item => registeredStudentIds.includes(item.id))
                        ) :
                        (
                          props.students.filter(item => eligibleStudentIds.includes(item.id))
                        ) )
                        .map(({ id, name, email, college, branch, perc10th, perc12th, clgAgg }) => 
                        ({ id, name, email, college, branch, perc10th, perc12th, clgAgg }))
                        
                    }
                    filename={`${currentCompany.name}-${regOrElig}-Students-${selected}`}>
                  Export {selected} {regOrElig} Students
                </CSVLink>
           </Button>
        ]}
      >
        <h2>{currentCompany.name ? currentCompany.name : " "} Drive Statistics</h2>
        <Row>
            <Col span={12}>
              <br></br>
                <b> Total students: </b>{allStudentCount}<br></br><br></br>
                <b> Total Eligible students from </b>
                <Select
                    defaultValue={"All Depts."}
                    onChange={handleEligibleChange}
                    options={[
                        {
                            value: 'All Depts.',
                            label: 'All Depts.',
                        },
                    ]}
                />: {eligibleStudentsCount !== null ? eligibleStudentsCount : 'Loading...'}<br></br><br></br>
                <b> Total Registered students from </b>
                <Select
                    defaultValue={selected}
                    onChange={handleSelectedChange}
                    options={[
                        {
                            value: 'All Depts.',
                            label: 'All Depts.',
                        },
                    ]}
                />: {registeredStudentsCount !== null ? registeredStudentsCount : 'Loading...'}
                
            </Col>
            <Col span={12}>
                <Row>
                    <Col span={8}>
                      <Row>
                          &nbsp;&nbsp;
                          <Progress type="circle" percent={((registeredStudentsCount/eligibleStudentsCount)*100).toFixed(2)} />
                      </Row><br></br>
                      <Row>
                          <b> Registered Students </b>
                      </Row>
                    </Col>
                    <Col span={8} offset={4}>
                      <Row>
                          <Progress type="circle" percent={((eligibleStudentsCount/allStudentCount)*100).toFixed(2)} />
                      </Row><br></br>
                      <Row>
                          <b> Eligible Students </b>
                      </Row><br></br><br></br>
                    </Col>
                </Row>
            </Col>
        </Row>

      </Modal>
        { companies.map( company=>(<div key={company.id}> 
            <Card
            title={company.role}
            bordered={true}
            style={{
              maxWidth: 1000,
            }}
            extra={
              <Space>
                <Button type="link" size="small" onClick={()=>{setCompanyModalOpen(true); setCurrentCompany(company)}}> Details </Button>
                <Button type="link" size="small" onClick={()=>{setStatisticsModalOpen(true); setCurrentCompany(company); console.log("currentComp", company.id)}}> Statistics </Button>
                <Button type="link" size="small" onClick={()=>{setDeleteModalOpen(true); setCurrentCompany(company)}}danger> Delete </Button>
              </Space>
            }
            >

              <h3>{company.name}</h3>
              <p></p>
              <Row justify="space-evenly">
                <Col span={4}>
                    <img alt='company' src="/images/defaultCompany.png" width={60}/>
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
        
            </Card><br></br><br></br></div>
        ))}
      </>
    );
  }

  export default Drives;