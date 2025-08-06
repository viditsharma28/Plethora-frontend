import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import { Layout } from 'antd';
const {Footer } = Layout;

function App() {
  return (
    <div className="App">
      
          <Home/>
          <Footer
              style={{
                textAlign: 'center',
                marginTop : 'auto',
              }}
            >
              Plethora ©2023 Created by BE-COMP-2023 Group-33
          </Footer>

    </div>
  );
}

export default App;
