import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import './Admin.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalElections: 0,
        activeElections: 0,
        totalVotes: 0,
        recentElections: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await api.get('/elections');
            const elections = response.data.elections;

            const totalElections = elections.length;
            const activeElections = elections.filter((e) => e.status === 'active').length;
            const totalVotes = elections.reduce((sum, e) => sum + (e.totalVotes || 0), 0);
            const recentElections = elections.slice(0, 5);

            setStats({
                totalElections,
                activeElections,
                totalVotes,
                recentElections,
            });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="main-content">
                <div className="content-header">
                    <h1>Admin Dashboard</h1>
                    <p>Manage elections and monitor blockchain integrity</p>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                        <p>Loading dashboard...</p>
                    </div>
                ) : (
                    <>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-icon">📊</div>
                                <div className="stat-info">
                                    <h3>{stats.totalElections}</h3>
                                    <p>Total Elections</p>
                                </div>
                            </div>

                            <div className="stat-card active">
                                <div className="stat-icon">🔴</div>
                                <div className="stat-info">
                                    <h3>{stats.activeElections}</h3>
                                    <p>Active Elections</p>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">🗳️</div>
                                <div className="stat-info">
                                    <h3>{stats.totalVotes}</h3>
                                    <p>Total Votes Cast</p>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon">⛓️</div>
                                <div className="stat-info">
                                    <h3>{stats.totalVotes}</h3>
                                    <p>Blockchain Blocks</p>
                                </div>
                            </div>
                        </div>

                        <div className="quick-actions">
                            <h2>Quick Actions</h2>
                            <div className="action-buttons">
                                <Link to="/admin/create-election" className="action-btn primary">
                                    <span className="action-icon">➕</span>
                                    <span>Create New Election</span>
                                </Link>
                                <Link to="/admin/manage-elections" className="action-btn">
                                    <span className="action-icon">⚙️</span>
                                    <span>Manage Elections</span>
                                </Link>
                                <Link to="/admin/blockchain" className="action-btn">
                                    <span className="action-icon">⛓️</span>
                                    <span>View Blockchain</span>
                                </Link>
                                <Link to="/admin/results" className="action-btn">
                                    <span className="action-icon">📈</span>
                                    <span>View Results</span>
                                </Link>
                            </div>
                        </div>

                        <div className="recent-elections">
                            <h2>Recent Elections</h2>
                            {stats.recentElections.length === 0 ? (
                                <p className="empty-state">No elections created yet</p>
                            ) : (
                                <div className="elections-list">
                                    {stats.recentElections.map((election) => (
                                        <div key={election._id} className="election-item">
                                            <div className="election-info">
                                                <h3>{election.title}</h3>
                                                <p>{election.description}</p>
                                                <span className={`status-badge ${election.status}`}>
                                                    {election.status}
                                                </span>
                                            </div>
                                            <div className="election-stats">
                                                <div className="stat">
                                                    <span className="stat-value">{election.totalVotes || 0}</span>
                                                    <span className="stat-label">Votes</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
