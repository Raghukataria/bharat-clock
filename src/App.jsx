import Clockheading from './components/Clockheading'
import Clockslogan from './components/Clockslogan'
import CurrentTime from './components/currentTime'
import "bootstrap/dist/css/bootstrap.min.css";

import './App.css'


function App() {
  

  return <center> 
    <Clockheading></Clockheading>
    <Clockslogan></Clockslogan>
    <CurrentTime></CurrentTime>
  </center>
}

export default App
