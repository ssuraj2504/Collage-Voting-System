import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import './Admin.css';

const ManageElections = () => {
    const navigate = useNavigate();
    const [elections, setElections] = useState([]);
    const [selectedElection, setSelectedElection] = useState(null);
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCandidateForm, setShowCandidateForm] = useState(false);
    const [candidateForm, setCandidateForm] = useState({
        name: '',
        party: '',
        symbol: '',
        description: '',
    });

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

    const fetchCandidates = async (electionId) => {
        try {
            const response = await api.get(`/elections/${electionId}/candidates`);
            setCandidates(response.data.candidates);
        } catch (error) {
            console.error('Error fetching candidates:', error);
        }
    };

    const selectElection = (election) => {
        setSelectedElection(election);
        fetchCandidates(election._id);
    };

    const updateElectionStatus = async (electionId, status) => {
        try {
            await api.put(`/elections/${electionId}/status`, { status });
            alert(`Election ${status} successfully!`);
            fetchElections();
            if (selectedElection?._id === electionId) {
                setSelectedElection({ ...selectedElection, status });
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating election');
        }
    };

    const handleAddCandidate = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/elections/${selectedElection._id}/candidates`, candidateForm);
            alert('Candidate added successfully!');
            setCandidateForm({ name: '', party: '', symbol: '', description: '' });
            setShowCandidateForm(false);
            fetchCandidates(selectedElection._id);
        } catch (error) {
            alert(error.response?.data?.message || 'Error adding candidate');
        }
    };

    if (loading) {
        return (
            <div className="dashboard-layout">
                <Sidebar />
                <div className="main-content">
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                        <p>Loading elections...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="main-content">
                <div className="content-header">
                    <h1>Manage Elections</h1>
                    <p>Control election status and manage candidates</p>
                </div>

                <div className="manage-layout">
                    <div className="elections-list-panel">
                        <h2>Elections</h2>
                        {elections.map((election) => (
                            <div
                                key={election._id}
                                className={`election-item ${selectedElection?._id === election._id ? 'selected' : ''}`}
                                onClick={() => selectElection(election)}
                            >
                                <h3>{election.title}</h3>
                                <span className={`status-badge ${election.status}`}>{election.status}</span>
                            </div>
                        ))}
                    </div>

                    <div className="election-details-panel">
                        {selectedElection ? (
                            <>
                                <div className="election-header">
                                    <div>
                                        <h2>{selectedElection.title}</h2>
                                        <p>{selectedElection.description}</p>
                                    </div>
                                    <div className="election-actions">
                                        {selectedElection.status === 'upcoming' && (
                                            <button
                                                onClick={() => updateElectionStatus(selectedElection._id, 'active')}
                                                className="btn-success"
                                            >
                                                Start Election
                                            </button>
                                        )}
                                        {selectedElection.status === 'active' && (
                                            <button
                                                onClick={() => updateElectionStatus(selectedElection._id, 'ended')}
                                                className="btn-danger"
                                            >
                                                End Election
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="candidates-section">
                                    <div className="section-header">
                                        <h3>Candidates ({candidates.length})</h3>
                                        {selectedElection.status === 'upcoming' && (
                                            <button
                                                onClick={() => setShowCandidateForm(!showCandidateForm)}
                                                className="btn-primary"
                                            >
                                                + Add Candidate
                                            </button>
                                        )}
                                    </div>

                                    {showCandidateForm && (
                                        <form onSubmit={handleAddCandidate} className="candidate-form">
                                            <div className="form-row">
                                                <input
                                                    type="text"
                                                    placeholder="Candidate Name"
                                                    value={candidateForm.name}
                                                    onChange={(e) => setCandidateForm({ ...candidateForm, name: e.target.value })}
                                                    required
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Party"
                                                    value={candidateForm.party}
                                                    onChange={(e) => setCandidateForm({ ...candidateForm, party: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="form-row">
                                                <input
                                                    type="text"
                                                    placeholder="Symbol (emoji)"
                                                    value={candidateForm.symbol}
                                                    onChange={(e) => setCandidateForm({ ...candidateForm, symbol: e.target.value })}
                                                    required
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Description"
                                                    value={candidateForm.description}
                                                    onChange={(e) => setCandidateForm({ ...candidateForm, description: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <button type="submit" className="btn-primary">Add Candidate</button>
                                        </form>
                                    )}

                                    <div className="candidates-grid">
                                        {candidates.map((candidate) => (
                                            <div key={candidate._id} className="candidate-card">
                                                <div className="candidate-symbol-large">{candidate.symbol}</div>
                                                <h4>{candidate.name}</h4>
                                                <p className="party">{candidate.party}</p>
                                                <p className="description">{candidate.description}</p>
                                                {selectedElection.status !== 'upcoming' && (
                                                    <div className="vote-count">{candidate.voteCount} votes</div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="empty-state">
                                <p>Select an election to manage</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageElections;
