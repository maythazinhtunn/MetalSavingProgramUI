import React, { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

interface PrivateRouteProps {
    children: ReactNode;
}

interface DecodedToken {
    exp: number;
}

const isTokenValid = (token: string | null): boolean => {
    if (!token) return false;
    try {
    const decoded = jwtDecode<DecodedToken>(token);
    const currentTime = Date.now() / 1000;
    return decoded.exp > currentTime;
    } catch (err) {
    console.error("Invalid token", err);
    return false;
    }
};

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
    const token = localStorage.getItem("authToken");
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

    if (!isAuthenticated || !isTokenValid(token)) {
    // Clear all auth-related items
    localStorage.removeItem("authToken");
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userData"); // If you store user data
    
    return <Navigate to="/sign-in" replace />;
    }

    return <>{children}</>;
};

export default PrivateRoute;