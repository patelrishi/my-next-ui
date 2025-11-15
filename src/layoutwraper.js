"use client"
import {Provider,useSelector}  from "react-redux";
import { Login } from "./app/Login/page";
import { appStore } from "./app/Redux/store";
import { appReducer } from "./app/Redux/appReducer";


export default function layoutwraper({ children }) {
  const isLogged = useSelector((state)=>{  //false.appReducer.dispatch true | this converted to ==> true
    return state?.appReducer?.isLogIn //this means initialstate.appReducerinside.dispatchinsidepayload variable
  }) // false converted to true

  return (
    <html lang="en">
      <body >
        <Provider store={appStore}>
          {isLogged ? children : <Login/> }
        </Provider>
      </body>
    </html>
  );
}
