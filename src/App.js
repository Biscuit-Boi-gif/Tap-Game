import Navbar from './Navbar';
import Home from './Home';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Decode from './Decode';
import Write from './Write';
import BlogDetails from './BlogDetails';
import NotFound from './NotFound';
import D1 from './D1';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="content">
          <Switch>
            <Route exact path="/">
              <Home />
            </Route>
            <Route path="/Decode">
              <Decode />
            </Route>
            <Route path="/Write">
              <Write />
            </Route>
            <Route path="/decodeLevels/D1">
              <D1 />
            </Route>
            {/*<Route path="/decodeLevels/D2">
              <D2 />
            </Route>
            <Route path="/decodeLevels/D3">
              <D3 />
            </Route>
            <Route path="/decodeLevels/D4">
              <D4 />
            </Route>
            <Route path="/decodeLevels/D5">
              <D5 />
            </Route>
            <Route path="/decodeLevels/D6">
              <D6 />
            </Route>
            <Route path="/decodeLevels/D7">
              <D7 />
            </Route>
            <Route path="/decodeLevels/D8">
              <D8 />
            </Route>
            <Route path="/decodeLevels/E1">
              <E1 />
            </Route>
            <Route path="/decodeLevels/E2">
              <E2 />
            </Route>
            <Route path="/decodeLevels/E3">
              <E3 />
            </Route>
            <Route path="/decodeLevels/E4">
              <E4 />
            </Route>
            <Route path="/decodeLevels/E5">
              <E5 />
            </Route>
            <Route path="/decodeLevels/DE">
              <E6 />
            </Route>
            <Route path="/decodeLevels/E7">
              <E7 />
            </Route>
            <Route path="/decodeLevels/E8">
              <E8 />
            </Route>*/}
            <Route path="*">
              <NotFound />
            </Route>
          </Switch>
        </div>
      </div>
    </Router>
  );
}

export default App;
