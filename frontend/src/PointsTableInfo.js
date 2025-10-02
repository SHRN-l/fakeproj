import React, { useEffect, useState } from 'react';
import './PointsTableInfo.css';

function PointsTableInfo() {
    const [pointsTable, setPointsTable] = useState([]);
    const [loading, setLoading] = useState(true);

    const [functionOneData, setFunctionOneData] = useState(null);
    const [functionTwoData, setFunctionTwoData] = useState(null);
    const [functionThreeData, setFunctionThreeData] = useState(null);

    useEffect(() => {
        // Fetch the points table data
        const fetchPointsTable = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/points-table');
                const data = await response.json();
                setPointsTable(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching points table:', error);
                setLoading(false);
            }
        };
        

        const fetchStoredFunctions = async () => {
            try {
                const [funcOneRes, funcTwoRes, funcThreeRes] = await Promise.all([
                    fetch('http://localhost:5000/api/function-one'),
                    fetch('http://localhost:5000/api/function-two'),
                    fetch('http://localhost:5000/api/function-three')
                ]);
                const functionOne = await funcOneRes.json();
                const functionTwo = await funcTwoRes.json();
                const functionThree = await funcThreeRes.json();

                setFunctionOneData(functionOne.total_assists); // Assuming API returns { total_assists: value }
                setFunctionTwoData(functionTwo.total_goals);   // Assuming API returns { total_goals: value }
                setFunctionThreeData(functionThree.total_matches); // Assuming API returns { total_matches: value }
            } catch (error) {
                console.error('Error fetching function data:', error);
            }
        };

        fetchPointsTable();
        fetchStoredFunctions();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="points-table-container">
            <h2>Points Table</h2>
            <div className="stored-function-results" style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '20px' }}>
                <div className="function-result">
                    <h3>Total Matches Played:</h3> 
                    <p>{functionThreeData !== null ? functionThreeData : 'Loading...'}</p>
                </div>
                
                <div className="function-result">
                    <h3>Total Goals Scored:</h3> 
                    <p>{functionTwoData !== null ? functionTwoData : 'Loading...'}</p>
                </div>

                <div className="function-result">
                    <h3>Total Assists:</h3> 
                    <p>{functionOneData !== null ? functionOneData : 'Loading...'}</p>
                </div>
                
            </div>
            <table className="points-table">
                <thead>
                    <tr>
                        {/* Replace column names with actual ones from your data */}
                        <th>Serial_Number</th>
                        <th>Club_Name</th>
                        <th>Matches_Played</th>
                        <th>Matches_Won</th>
                        <th>Matches_Lost</th>
                        <th>Total_Goals_Scored</th>
                        <th>Points</th>
                    </tr>
                </thead>
                <tbody>
                    {pointsTable.map((row, index) => (
                        <tr key={index}>
                            {/* Replace keys with actual keys from your database */}
                            <td>{row.Serial_Number}</td>
                            <td>{row.Club_Name}</td>
                            <td>{row.Matches_Played}</td>
                            <td>{row.Matches_Won}</td>
                            <td>{row.Matches_Lost}</td>
                            <td>{row.Total_Goals_Scored}</td>
                            <td>{row.Points}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default PointsTableInfo;