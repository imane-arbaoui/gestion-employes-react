import React from "react"
import ReactDom from "react-dom/client"
import{ store} from "./redux/store"
import {Provider} from "react-redux"
import 'bootstrap/dist/css/bootstrap.min.css'
import App from "./component/App";
 

const root =ReactDom.createRoot(document.getElementById('root'));
root.render(
    <Provider store={store}>
          <App/>
    </Provider>
)

