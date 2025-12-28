import React, { useContext } from 'react'
import { Authcontext } from '../Authcontext';
import { Navigate } from 'react-router';

export const Protected = ({ element }) => {
  
  const { isAuthenticated } = useContext(Authcontext);
  if (!isAuthenticated) {
    return <Navigate to="/login" replace/>
  }
  
  
  return (
    element
  )
}
