import React, { Suspense, lazy,useState } from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import {Provider,useDispatch} from 'react-redux'
import { ThemeProvider } from '@material-ui/core';
import { MuiPickersUtilsProvider } from '@material-ui/pickers';
import DayJSUtils from '@date-io/dayjs';
import theme from './materialTheme';
import ErrorBoundary from './ErrorBoundary';
import _, { extend } from "lodash"
import {setToken} from "../src/actions/UserActions"
import configureStore from './store';
import DataHandler from './services/DataHandler'
import { persistStore } from 'redux-persist';
import './App.css';
const reducers = require('./reducers').default;





const Home = lazy(() => import('./pages/home'));
const AddTransaction = lazy(() => import('./pages/addTransaction'));
const Register = lazy(() => import('./pages/register'));
const Transaction = lazy(() => import('./pages/transaction'));
const search = window.location.search;
const params = new URLSearchParams(search);
const tkn = params.get("tkn") || null;
 
const Loading = () => {
  return <div className="loading">Loading...</div>;
};

export default class App extends React.Component{
  persistor = {};
  state = {
    isLoading: true,
    store: configureStore(reducers, () => {
      this._loadingCompleted();
      this.setState({ isLoading: false });
    })
  };

  _loadingCompleted = () => {
    DataHandler.setStore(this.state.store);
    // Util.getCsrfToken();
    this.persistor = persistStore(this.state.store);
  }; 

  render() {
    if (this.state.isLoading) {
        return <div className="loading">Loading...</div>;
    }

    return (
      <Provider store={this.state.store}>
          <React.StrictMode>
          <MuiPickersUtilsProvider utils={DayJSUtils}>
          <ThemeProvider theme={theme}>
            <BrowserRouter>
              <ErrorBoundary>
                <Suspense fallback={<Loading />}>
                  <Switch>
                    <Route exact path="/">
                      <Redirect to="/register" />
                    </Route>
                    <Route path="/home" component={Home} />
                    <Route path="/register" component={Register} />
                    <Route path="/add" component={AddTransaction} />
                    <Route path="/transaction/:id" component={Transaction} />
                    <Route component={() => <Redirect to="/home" />} />
                  </Switch>
                </Suspense>
              </ErrorBoundary>
            </BrowserRouter>
          </ThemeProvider>
          </MuiPickersUtilsProvider>
          </React.StrictMode>
          </Provider>
    );
  }
}

// const Loading = () => {
//   return <div className="loading">Loading...</div>;
// };

// const App: React.FC = (): JSX.Element => {
//   const [someStore, setStore] = useState({});
//   const [loading, setLoading] = useState(true);

//   setStore(configureStore(reducers ,()=>{
//     setLoading(false)
//   }))
//   const dispatch = useDispatch();
//   if(!_.isEmpty(tkn)){
//     dispatch(setToken(tkn))
// }
// if(loading){
//   return <Loading/>
// }
//   return (
//     <Provider store={someStore}>
//     <React.StrictMode>
//     <MuiPickersUtilsProvider utils={DayJSUtils}>
//     <ThemeProvider theme={theme}>
//       <BrowserRouter>
//         <ErrorBoundary>
//           <Suspense fallback={<Loading />}>
//             <Switch>
//               <Route exact path="/">
//                 <Redirect to="/register" />
//               </Route>
//               <Route path="/home" component={Home} />
//               <Route path="/register/:tkn" component={Register} />
//               <Route path="/register" component={Register} />
//               <Route path="/add" component={AddTransaction} />
//               <Route path="/transaction/:id" component={Transaction} />
//               <Route component={() => <Redirect to="/home" />} />
//             </Switch>
//           </Suspense>
//         </ErrorBoundary>
//       </BrowserRouter>
//     </ThemeProvider>
//     </MuiPickersUtilsProvider>
//     </React.StrictMode>
//     </Provider>
//   );
// };

// export default App;
