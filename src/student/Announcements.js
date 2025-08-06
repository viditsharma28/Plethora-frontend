import { Button, Card, Input, Row, Col } from 'antd'
import { SendOutlined, PaperClipOutlined, UserOutlined } from '@ant-design/icons'
import React, { useEffect } from 'react';
import { useRef } from 'react';

const Announcements = () => {

  const messagesEndRef = useRef(null);

  useEffect(()=>{
    messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
  }, [])

  return (
    <Card style={{}}>
        
        
        <Card style={{
          overflow: "auto", height: "500px", backgroundColor: "rgb(245, 245, 245)"
        }}
        ref={messagesEndRef}
        >
        <Button type="primary" shape="circle" ghost disabled icon={<UserOutlined />}></Button>
            &nbsp; Savita Sharma (TPO)
            <br></br><br></br>
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
                All the best students for your placement drive! don't forget to take all the required documents with you.
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
                Good luck with your placement drive! 
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
                Make sure to bring all required documents for your placement drive. We wish you the best of luck! 
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
            All the best to the students for their placement. Don't miss out on any required documents for a successful drive!
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
            Bring all the necessary documents and give it your best shot
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
                You all can do it! It's Mass Recruitment.
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
            Good luck with your placement! Remember to take all the necessary documents. You've got this! Wishing success to all the students for their placement drive. Make sure to bring all required documents! Don't forget any required documents for your placement. Best of luck to all the students for a successful drive!
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
                All the best students for your placement drive! don't forget to take all the required documents with you.
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
                All the best students for your placement drive! don't forget to take all the required documents with you.
            </Card><br/> 
            <Card style={{ color:"rgb(70, 118, 251)", display: 'inline-block', whiteSpace: 'pre-wrap', borderRadius: '30px', marginBottom: "10px"}}>
                All the best students for your placement drive! don't forget to take all the required documents with you.
            </Card><br/> 
        </Card><br></br>
        {/* <Row>
            <Col span = {22}>
                <Input type='text' placeholder='type here...'></Input>
                
            </Col>
            <Col span = {2} > &nbsp;
                <Button type='primary' ghost shape="circle" size='default' icon={<PaperClipOutlined />}></Button>&nbsp;
                <Button type='primary' shape="circle" size='default' icon={<SendOutlined />}></Button>
            </Col>
        </Row> */}
    </Card>
  )
}

export default Announcements;
