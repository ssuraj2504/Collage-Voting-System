import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Voter.css';

const VoteNow = () => {
    const { electionId } = useParams();
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();

    const [election, setElection] = useState(null);
    const [candidates, setCandidates] = useState([]);
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [loading, setLoading] = useState(true);
    const [voting, setVoting] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    useEffect(() => {
        fetchElectionData();
    }, [electionId]);

    const fetchElectionData = async () => {
        try {
            const [electionRes, candidatesRes] = await Promise.all([
                api.get(`/elections/${electionId}`),
                api.get(`/elections/${electionId}/candidates`)
            ]);

            setElection(electionRes.data.election);
            setCandidates(candidatesRes.data.candidates);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching election data:', error);
            setLoading(false);
        }
    };

    const handleVote = async () => {
        if (!selectedCandidate) return;

        setVoting(true);
        try {
            const response = await api.post('/vote', {
                electionId,
                candidateId: selectedCandidate
            });

            // Update user context
            const updatedUser = { ...user, hasVoted: true, votedElectionId: electionId };
            updateUser(updatedUser);

            // Show success and redirect
            alert('Vote cast successfully! Your vote is now on the blockchain.');
            navigate('/voter/receipt');
        } catch (error) {
            alert(error.response?.data?.message || 'Error casting vote');
        }
        setVoting(false);
        setShowConfirmation(false);
    };

    if (loading) {
        return (
            <div className="dashboard-layout">
                <Sidebar />
                <div className="main-content">
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                        <p>Loading election...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!election || election.status !== 'active') {
        return (
            <div className="dashboard-layout">
                <Sidebar />
                <div className="main-content">
                    <div className="error-state">
                        <h2>Election Not Available</h2>
                        <p>This election is not currently active.</p>
                        <button onClick={() => navigate('/voter/dashboard')} className="btn-primary">
                            Back to Dashboard
                        </button>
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
                    <h1>{election.title}</h1>
                    <p>{election.description}</p>
                </div>

                <div className="voting-container">
                    <h2>Select Your Candidate</h2>
                    <div className="candidates-grid">
                        {candidates.map((candidate) => (
                            <div
                                key={candidate._id}
                                className={`candidate-card ${selectedCandidate === candidate._id ? 'selected' : ''}`}
                                onClick={() => setSelectedCandidate(candidate._id)}
                            >
                                <div className="candidate-symbol">{candidate.symbol}</div>
                                <h3>{candidate.name}</h3>
                                <p className="candidate-party">{candidate.party}</p>
                                <p className="candidate-description">{candidate.description}</p>
                            </div>
                        ))}
                    </div>

                    {selectedCandidate && (
                        <div className="vote-actions">
                            <button
                                onClick={() => setShowConfirmation(true)}
                                className="btn-vote-submit"
                                disabled={voting}
                            >
                                {voting ? 'Submitting Vote...' : 'Cast Vote'}
                            </button>
                        </div>
                    )}
                </div>

                {showConfirmation && (
                    <div className="modal-overlay" onClick={() => setShowConfirmation(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <h2>Confirm Your Vote</h2>
                            <p>Are you sure you want to vote for:</p>
                            <div className="confirmation-candidate">
                                <h3>{candidates.find(c => c._id === selectedCandidate)?.name}</h3>
                                <p>{candidates.find(c => c._id === selectedCandidate)?.party}</p>
                            </div>
                            <p className="warning-text">⚠️ This action cannot be undone. You can only vote once.</p>
                            <div className="modal-actions">
                                <button onClick={() => setShowConfirmation(false)} className="btn-secondary">
                                    Cancel
                                </button>
                                <button onClick={handleVote} className="btn-primary" disabled={voting}>
                                    {voting ? 'Submitting...' : 'Confirm Vote'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VoteNow;
