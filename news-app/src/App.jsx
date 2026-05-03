import Banner from "./components/Banner"
import Card from "./components/Card"
import Navbar from "./components/Navbar"
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
function App() {

  return (
    <>
    <Router>
    <Banner/>
    
    <Navbar/>
     <Switch>
    <Route path="/home"><Card key = "general" pageSize={6} country='us' category="general"/></Route>
    <Route path="/buisness"><Card key ="buisness"  pageSize={6} country='us' category="buisness"/></Route>
    <Route path="/entertainment"><Card key ="entertianment"  pageSize={6} country='us' category="entertainment"/></Route>
    <Route path="/general"><Card key ="general"  pageSize={6} country='us' category="general"/></Route>
    <Route path="/science"><Card key ="science" pageSize={6} country='us' category="science"/></Route>
    <Route path="/sports"><Card key ="sports" pageSize={6} country='us' category="sports"/></Route>
    <Route path="/technology"><Card key = "technology" pageSize={6} country='us' category="technology"/></Route>
    </Switch>
    </Router>
   
      
    </>
  )
}

export default App


