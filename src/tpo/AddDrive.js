import { Form, Input, Select, Upload, Button, Row, Col, Modal, Space, DatePicker, TimePicker, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
const { TextArea } = Input;

const AddDrive = (props) => {
  const [dateStr, setDateStr] = useState();
  const [timeStr, setTimeStr] = useState();
  const [dateAndTimeStr, setDateAndTimeStr] = useState("");
  const [messageApi, contextHolder] = message.useMessage();
  const token = props.token;
  const [form] = Form.useForm();
  const [AddDriveModalLoading, setAddDriveModalLoading] = useState(false);

  const handleCancel = () =>{
    props.setIsOpen(false);
  }

  const  handleAddDrive = async(e) => {
    setAddDriveModalLoading(true);
    const {excludedField1, excludedField2, ...data} = e;
    const finalData = {...data, "driveClosingTime": dateAndTimeStr }
    const formData = JSON.stringify(finalData);
    let config = {
      maxBodyLength: Infinity,
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': `Bearer ${token}`
      },
    };


    await axios.post('http://localhost:8080/api/v1/addCompany', formData, config)
                .then((response)=>{
                  setTimeout(() => {
                    props.setIsOpen(false);
                    setAddDriveModalLoading(false);
                  }, 2000);
                  messageApi.open({
                    type: 'success',
                    content: ` Successfully Added ${finalData.name} Drive!`,
                  });
                })
                .catch((error)=>{
                  console.log(error, formData)
                  messageApi.open({
                    type: 'error',
                    content: ` Could not add ${finalData.name} Drive due to some error!`,
                  });
                })

    
    props.setRefreshDrives(props.refreshDrives++)
    
  };

  

  const onDateChange = (date, dateString) => {
    setDateStr(dateString);
  }

  const onTimeChange = (time, timeString) => {
    setTimeStr(timeString);
  }

  useEffect(() => {
    setDateAndTimeStr(`${dateStr}T${timeStr}`);
  }, [dateStr, timeStr]);

  console.log();
  return (<> {contextHolder}
    <Modal
      open={props.isOpen}
      title="Add New Drive"
      onCancel={handleCancel}
      width={1000}
      footer={[
        
      ]}
      
    >
      <Form 
        form={form}
        onFinish={handleAddDrive}
        labelCol={{ span: 12 }}
        wrapperCol={{ span: 10 }}
      >

        <Row>
            <Col span={12}>
        <Form.Item 
            label="Company Name"
            name="name"
            rules={[
                {
                  required: true,
                  message: 'Please input your Email!',
                },
              ]}>
            <Input/>
        </Form.Item>

        <Form.Item 
            label="Employee Role"
            name="role"
            rules={[
                {
                  required: true,
                  message: 'Please input Role!',
                },
              ]}>
            <Input/>
        </Form.Item>

        <Form.Item 
            label="CTC"
            name="ctc"
            rules={[
                {
                  required: true,
                  message: 'Please input CTC!',
                },
              ]}>
            <Input/>
        </Form.Item>

        <Form.Item 
            label="Location"
            name="location"
            rules={[
                {
                  required: true,
                  message: 'Please input Location!',
                },
              ]}>
            <Input/>
        </Form.Item>

        <Form.Item 
            label="Job Type"
            name="type"
            rules={[
                {
                  required: true,
                  message: 'Please Select Type!',
                },
              ]}>

        <Select
                    onChange={console.log("")}
                    options={[
                        {   key: '1',
                            value: 'Full-Time',
                            label: 'Full-Time',
                        },
                        {
                            key: '2',
                            value: 'Part-Time',
                            label: 'Part-Time',
                        },
                        {   
                            key: '3',
                            value: 'Internship',
                            label: 'Internship',
                        },
                    ]}
                />
        </Form.Item>

        </Col>
        <Col>

        <Form.Item 
            label="Minimum Required 12th %"
            name="min12thPerc"
            rules={[
                {
                  required: true,
                  message: 'Please input Required 12th %!',
                },
              ]}>
            <Input/>
        </Form.Item>

        <Form.Item 
            label="Minimum College SGPA"
            name="minClgAgg"
            rules={[
                {
                  required: true,
                  message: 'Please input Required College Aggregate!',
                },
              ]}>
            <Input/>
        </Form.Item>

        <Form.Item 
            label="Minimum Active Backlogs"
            name="minActiveKt"
            rules={[
                {
                  required: true,
                  message: 'Please input Minimum Active Backlogs!',
                },
              ]}>
            <Input/>
        </Form.Item>
        <Form.Item 
            label="Drive Closing Date"
            name="excludedField1"
            rules={[
                {
                  required: true,
                  message: 'Please input Drive Closing Date!',
                },
              ]}>
            <DatePicker onChange={onDateChange} /> 
        </Form.Item>
        <Form.Item 
            label="Drive Closing Time"
            name="excludedField2"
            rules={[
                {
                  required: true,
                  message: 'Please input Drive Closing Time!',
                },
              ]}>
            <TimePicker onChange={onTimeChange} />
        </Form.Item>

        </Col>
        </Row>
        <Row>
              <Col span={18}>

              <Form.Item 
                    label="Company Description"
                    name="description"
                    rules={[
                        {
                        required: true,
                        message: 'Please input Description!',
                        },
                    ]}>
                    <TextArea rows={4}/>
                </Form.Item>


                <Form.Item
                    label="Attachment"
                    name="attachment"
                    rules={[{required: false,}]}>

                    <Upload name="attachment" action="" listType="picture">
                        <Button>
                        <UploadOutlined /> Click to upload
                        </Button>
                    </Upload>

                </Form.Item>
              </Col>
              
        </Row>
        <div style={{float: "right"}}>
                <Form.Item>
                <Space>
                <Button key='cancel' onClick={handleCancel}> Cancel </Button>
                  <Button key='ok' type='primary' htmlType="submit" loading={AddDriveModalLoading} > 
                      Add
                  </Button>
                </Space>
                </Form.Item>
          </div><br></br>
      </Form>
    </Modal></>
  )
}

export default AddDrive
