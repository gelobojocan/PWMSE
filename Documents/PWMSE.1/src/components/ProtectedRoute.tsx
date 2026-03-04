import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { isSessionValid, getSession } from '../lib/auth';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const session = getSession();
  const isValid = isSessionValid();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (!isValid) {
    if (session.subscriptionStatus === 'expired') {
      return <Navigate to="/subscription" replace />;
    }
    if (session.subscriptionStatus === 'inactive') {
      return <Navigate to="/subscription" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
