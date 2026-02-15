import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import './Admin.css';

const ViewResults = () => {
    const [elections, setElections] = useState([]);
    const [selectedElection, setSelectedElection] = useState(null);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchElections();
    }, []);

    const fetchElections = async () => {
        try {
            const response = await api.get('/elections');
            setElections(response.data.elections.filter(e => e.status === 'ended'));
            setLoading(false);
        } catch (error) {
            console.error('Error fetching elections:', error);
            setLoading(false);
        }
    };

    const fetchResults = async (electionId) => {
        try {
            const response = await api.get(`/elections/${electionId}/results`);
            setResults(response.data);
        } catch (error) {
            alert(error.response?.data?.message || 'Error fetching results');
        }
    };

    const selectElection = (election) => {
        setSelectedElection(election);
        fetchResults(election._id);
    };

    const exportResults = () => {
        if (!results) return;

        const csvContent = [
            ['Candidate', 'Party', 'Votes'],
            ...results.candidates.map(c => [c.name, c.party, c.voteCount])
        ].map(row => row.join(',')).join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${selectedElection.title}-results.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    if (loading) {
        return (
            <div className="dashboard-layout">
                <Sidebar />
                <div className="main-content">
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                        <p>Loading...</p>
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
                    <h1>Election Results</h1>
                    <p>View verified results from completed elections</p>
                </div>

                <div className="results-layout">
                    <div className="elections-selector">
                        <h3>Completed Elections</h3>
                        {elections.length === 0 ? (
                            <p className="empty-state">No completed elections yet</p>
                        ) : (
                            elections.map((election) => (
                                <div
                                    key={election._id}
                                    className={`election-option ${selectedElection?._id === election._id ? 'selected' : ''}`}
                                    onClick={() => selectElection(election)}
                                >
                                    <h4>{election.title}</h4>
                                    <span className="vote-count">{election.totalVotes || 0} votes</span>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="results-viewer">
                        {selectedElection && results ? (
                            <>
                                <div className="results-header">
                                    <div>
                                        <h2>{selectedElection.title}</h2>
                                        <p>Total Votes: {results.election.totalVotes}</p>
                                        {results.blockchainValid && (
                                            <span className="validity-badge valid">✓ Blockchain Verified</span>
                                        )}
                                    </div>
                                    <button onClick={exportResults} className="btn-export">
                                        📥 Export Results
                                    </button>
                                </div>

                                <div className="results-grid">
                                    {results.candidates.map((candidate, index) => (
                                        <div key={candidate._id} className="result-card">
                                            <div className="result-rank">#{index + 1}</div>
                                            <div className="result-symbol">{candidate.symbol}</div>
                                            <h3>{candidate.name}</h3>
                                            <p className="result-party">{candidate.party}</p>
                                            <div className="result-votes">
                                                <span className="vote-count">{candidate.voteCount}</span>
                                                <span className="vote-label">votes</span>
                                            </div>
                                            <div className="result-bar">
                                                <div
                                                    className="result-fill"
                                                    style={{
                                                        width: `${(candidate.voteCount / results.election.totalVotes) * 100}%`
                                                    }}
                                                ></div>
                                            </div>
                                            <div className="result-percentage">
                                                {((candidate.voteCount / results.election.totalVotes) * 100).toFixed(1)}%
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">📈</div>
                                <p>Select an election to view results</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewResults;
