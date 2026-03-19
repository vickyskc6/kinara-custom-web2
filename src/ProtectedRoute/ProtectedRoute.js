import React from "react";
import { Redirect, Route } from "react-router-dom";
import { localStorageAuth } from '../Context/CoAppContext'

const PrivateRoute = ({
  component: Component,

  ...rest
}) => {
    let isAuthentication = localStorageAuth();
    return (
    <>
      <Route 

      
        {...rest}
        render={(props) =>
          !isAuthentication ? (
            <Redirect to="/" />
          ) : (
            <Component {...props} />
          )
        }
       
      />
    </>
  );
};

export default PrivateRoute;
