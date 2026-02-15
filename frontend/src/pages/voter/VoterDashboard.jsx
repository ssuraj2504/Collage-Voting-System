import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Voter.css';

const VoterDashboard = () => {
    const { user } = useAuth();
    const [elections, setElections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchElections();
    }, []);

    const fetchElections = async () => {
        try {
            const response = await api.get('/elections');
            setElections(response.data.elections);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching elections:', error);
            setLoading(false);
        }
    };

    const activeElections = elections.filter((e) => e.status === 'active');
    const upcomingElections = elections.filter((e) => e.status === 'upcoming');

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="main-content">
                <div className="content-header">
                    <h1>Welcome, {user?.name}!</h1>
                    <p>Your voice matters. Participate in secure, blockchain-verified elections.</p>
                </div>

                {user?.hasVoted && (
                    <div className="success-banner">
                        <span className="banner-icon">✅</span>
                        <div className="banner-content">
                            <h3>You've Successfully Voted!</h3>
                            <p>Your vote has been recorded on the blockchain. View your receipt for verification.</p>
                            <Link to="/voter/receipt" className="banner-link">View Receipt →</Link>
                        </div>
                    </div>
                )}

                {loading ? (
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                        <p>Loading elections...</p>
                    </div>
                ) : (
                    <>
                        {activeElections.length > 0 && (
                            <div className="section">
                                <h2>🔴 Active Elections</h2>
                                <div className="elections-grid">
                                    {activeElections.map((election) => (
                                        <div key={election._id} className="election-card active">
                                            <div className="card-header">
                                                <h3>{election.title}</h3>
                                                <span className="status-badge active">Active Now</span>
                                            </div>
                                            <p className="card-description">{election.description}</p>
                                            <div className="card-meta">
                                                <div className="meta-item">
                                                    <span className="meta-icon">📅</span>
                                                    <span>Ends: {new Date(election.endDate).toLocaleDateString()}</span>
                                                </div>
                                                <div className="meta-item">
                                                    <span className="meta-icon">🗳️</span>
                                                    <span>{election.totalVotes || 0} votes cast</span>
                                                </div>
                                            </div>
                                            {user?.hasVoted && user?.votedElectionId === election._id ? (
                                                <button className="btn-voted" disabled>
                                                    ✓ Already Voted
                                                </button>
                                            ) : (
                                                <Link to={`/voter/vote/${election._id}`} className="btn-vote">
                                                    Cast Your Vote →
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {upcomingElections.length > 0 && (
                            <div className="section">
                                <h2>📅 Upcoming Elections</h2>
                                <div className="elections-grid">
                                    {upcomingElections.map((election) => (
                                        <div key={election._id} className="election-card upcoming">
                                            <div className="card-header">
                                                <h3>{election.title}</h3>
                                                <span className="status-badge upcoming">Upcoming</span>
                                            </div>
                                            <p className="card-description">{election.description}</p>
                                            <div className="card-meta">
                                                <div className="meta-item">
                                                    <span className="meta-icon">📅</span>
                                                    <span>Starts: {new Date(election.startDate).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {elections.length === 0 && (
                            <div className="empty-state">
                                <div className="empty-icon">🗳️</div>
                                <h3>No Elections Available</h3>
                                <p>There are no elections at the moment. Check back later!</p>
                            </div>
                        )}
                    </>
                )}

                <div className="info-section">
                    <div className="info-card">
                        <h3>🔒 Secure & Transparent</h3>
                        <p>All votes are recorded on an immutable blockchain, ensuring transparency and preventing tampering.</p>
                    </div>
                    <div className="info-card">
                        <h3>🕵️ Anonymous Voting</h3>
                        <p>Your identity is hashed before being stored on the blockchain, maintaining your privacy while ensuring accountability.</p>
                    </div>
                    <div className="info-card">
                        <h3>✅ One Person, One Vote</h3>
                        <p>The system prevents duplicate voting, ensuring fair and democratic elections.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VoterDashboard;
