import { Button, Card, Input, Row, Col } from 'antd'
import { SendOutlined, PaperClipOutlined, UserOutlined } from '@ant-design/icons'
import React from 'react'

const Announcements = () => {
  return (
    <Card>
        
        
        <Card>
        <Button type="primary" shape="circle" ghost disabled icon={<UserOutlined />}></Button>
            &nbsp; Savita Sharma (TPO)
            <Card>
                All the best students for you placement drive! don't forget to take all the required documents with you.
            </Card>
        </Card><br></br>
        <Row>
            <Col span = {22}>
                <Input type='text' placeholder='type here...'></Input>
                
            </Col>
            <Col span = {2} > &nbsp;
                <Button type='primary' ghost shape="circle" size='default' icon={<PaperClipOutlined />}></Button>&nbsp;
                <Button type='primary' shape="circle" size='default' icon={<SendOutlined />}></Button>
            </Col>
        </Row>
    </Card>
  )
}

export default Announcements
