import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import './Admin.css';

const BlockchainViewer = () => {
    const [elections, setElections] = useState([]);
    const [selectedElection, setSelectedElection] = useState(null);
    const [blockchain, setBlockchain] = useState([]);
    const [isValid, setIsValid] = useState(null);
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

    const fetchBlockchain = async (electionId) => {
        try {
            const response = await api.get(`/blockchain/${electionId}`);
            setBlockchain(response.data.blockchain);
            setIsValid(response.data.isValid);
        } catch (error) {
            console.error('Error fetching blockchain:', error);
        }
    };

    const validateBlockchain = async () => {
        if (!selectedElection) return;

        try {
            const response = await api.get(`/blockchain/${selectedElection._id}/validate`);
            setIsValid(response.data.isValid);
            alert(response.data.message);
        } catch (error) {
            alert('Error validating blockchain');
        }
    };

    const selectElection = (election) => {
        setSelectedElection(election);
        fetchBlockchain(election._id);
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
                    <h1>Blockchain Explorer</h1>
                    <p>View and validate the immutable voting blockchain</p>
                </div>

                <div className="blockchain-layout">
                    <div className="elections-selector">
                        <h3>Select Election</h3>
                        {elections.map((election) => (
                            <div
                                key={election._id}
                                className={`election-option ${selectedElection?._id === election._id ? 'selected' : ''}`}
                                onClick={() => selectElection(election)}
                            >
                                <h4>{election.title}</h4>
                                <span className="vote-count">{election.totalVotes || 0} votes</span>
                            </div>
                        ))}
                    </div>

                    <div className="blockchain-viewer">
                        {selectedElection ? (
                            <>
                                <div className="blockchain-header">
                                    <div>
                                        <h2>{selectedElection.title}</h2>
                                        <p>Total Blocks: {blockchain.length || 0}</p>
                                    </div>
                                    <div className="blockchain-status">
                                        {isValid !== null && (
                                            <span className={`validity-badge ${isValid ? 'valid' : 'invalid'}`}>
                                                {isValid ? '✓ Valid Chain' : '⚠ Invalid Chain'}
                                            </span>
                                        )}
                                        <button onClick={validateBlockchain} className="btn-validate">
                                            🔍 Validate Chain
                                        </button>
                                    </div>
                                </div>

                                <div className="blocks-container">
                                    {blockchain.length === 0 ? (
                                        <p className="empty-state">No votes recorded yet</p>
                                    ) : (
                                        blockchain.map((block, index) => (
                                            <div key={block.hash} className="block-card">
                                                <div className="block-header">
                                                    <span className="block-index">Block #{block.index}</span>
                                                    {block.voterHash === 'GENESIS' && (
                                                        <span className="genesis-badge">Genesis</span>
                                                    )}
                                                </div>
                                                <div className="block-details">
                                                    <div className="block-field">
                                                        <label>Hash</label>
                                                        <code className="hash">{block.hash}</code>
                                                    </div>
                                                    <div className="block-field">
                                                        <label>Previous Hash</label>
                                                        <code className="hash">{block.previousHash}</code>
                                                    </div>
                                                    <div className="block-field">
                                                        <label>Voter Hash</label>
                                                        <code className="hash">{block.voterHash}</code>
                                                    </div>
                                                    <div className="block-field">
                                                        <label>Timestamp</label>
                                                        <span>{new Date(block.timestamp).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                                {index < blockchain.length - 1 && (
                                                    <div className="block-connector">⬇️</div>
                                                )}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">⛓️</div>
                                <p>Select an election to view its blockchain</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlockchainViewer;
