// App.js
import React, { useState, createContext, useContext, useEffect } from 'react';
import './App.css';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import AdminDashboard from './AdminDashboard';
import ClubInfo from './ClubInfo';
import PlayerInfo from './PlayerInfo';
import MatchInfo from './MatchInfo';
import RefereeInfo from './RefereeInfo';
import ManagerInfo from './ManagerInfo';
import StadiumInfo from './StadiumInfo';
import PointsTableInfo from './PointsTableInfo';
import Analytics from './Analytics';
import Login from './Login';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

export const RoleContext = createContext();

function App() {
    const [role, setRole] = useState(() => sessionStorage.getItem('role') || null);

    useEffect(() => {
        if (role) {
            sessionStorage.setItem('role', role);
        } else {
            sessionStorage.removeItem('role');
        }
    }, [role]);

    return (
        <RoleContext.Provider value={{ role, setRole }}>
            <Router>
                <div className="App">
                    <Navbar />
                    <Routes>
                        <Route path="/login" element={<Login />} />

                        {/* Dashboard routes based on role */}
                        <Route path="/dashboard" element={role === 'user' ? <Dashboard /> : <Navigate to="/login" />} />
                        <Route path="/admin-dashboard" element={role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />

                        {/* Redirect to login if no role is set */}
                        <Route path="/" element={<Navigate to={role ? (role === 'admin' ? "/admin-dashboard" : "/dashboard") : "/login"} />} />
                        
                        {/* Other routes */}
                        <Route path="/club-info" element={<ClubInfo />} />
                        <Route path="/player-info" element={<PlayerInfo />} />
                        <Route path="/match-schedules" element={<MatchInfo />} />
                        <Route path="/referees" element={<RefereeInfo />} />
                        <Route path="/manager-info" element={<ManagerInfo />} />
                        <Route path="/stadium-info" element={<StadiumInfo />} />
                        <Route path="/points-table" element={<PointsTableInfo />} />
                        <Route path="/analytics" element={<Analytics />} />
                    </Routes>
                </div>
            </Router>
        </RoleContext.Provider>
    );
}

export default App;
