import { Card, Col, Row, Space } from 'antd'
import React from 'react'
import { Radio } from 'antd';
import './../App.css';
import UserLoginForm from './UserLoginForm';


const Home = () => {
    return (
        <div>
            <Row>
                <Col className='home' style={{ backgroundColor: "#5d70fa", paddingLeft: "20px", paddingTop: "30px" }} span={10}>
                    <p style={{ fontSize: "90px", color: "white" }}>
                        <b>Plethora.</b>
                    </p>
                    <p style={{ fontSize: "20px", color: "white" }}>Welcome to Plethora, the ultimate training and placement management website!</p>
                </Col>
                <Col span={14} >
                    <Row>
                        <Col span={8} offset={8} >
                            <img className='logo' src='images/logo.png' />
                        </Col>
                    </Row>
                    <br/><br/>
                    <br/><br/>
                    
                        <Row>
                            <Col style={{textAlign: "center"}} span={8} offset={8}>
                                <Radio.Group defaultValue="a" buttonStyle="solid">
                                    <Radio.Button value="a">Student</Radio.Button>
                                    <Radio.Button value="b">TPO</Radio.Button>
                                </Radio.Group>
                            </Col>
                        </Row>

                        <br/><br/>
                        <Row>
                            <Col span={8} offset={8}>
                                <Card >
                                    <UserLoginForm/>
                                </Card>
                            </Col>
                        </Row>
                        <br/><br/>
                        <br/><br/>
                        <br/><br/>
                        <br/><br/>
                        <br/>
                </Col>
            </Row>
        </div>
    )
}

export default Home
