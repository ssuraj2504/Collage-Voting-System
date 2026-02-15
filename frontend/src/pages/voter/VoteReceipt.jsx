import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Voter.css';

const VoteReceipt = () => {
    const { user } = useAuth();
    const [receipt, setReceipt] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.hasVoted && user?.votedElectionId) {
            fetchReceipt();
        } else {
            setLoading(false);
        }
    }, [user]);

    const fetchReceipt = async () => {
        try {
            const response = await api.get(`/vote/receipt/${user.votedElectionId}`);
            setReceipt(response.data.receipt);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching receipt:', error);
            setLoading(false);
        }
    };

    const downloadReceipt = () => {
        const receiptText = `
BLOCKCHAIN VOTING RECEIPT
========================

Election: ${receipt.electionTitle}
Block Hash: ${receipt.blockHash}
Block Index: ${receipt.blockIndex}
Voter Hash: ${receipt.voterHash}
Timestamp: ${new Date(receipt.timestamp).toLocaleString()}

This receipt proves that your vote was recorded on the blockchain.
The block hash is unique and can be used to verify your vote.
    `;

        const blob = new Blob([receiptText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `vote-receipt-${receipt.blockIndex}.txt`;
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
                        <p>Loading receipt...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!user?.hasVoted || !receipt) {
        return (
            <div className="dashboard-layout">
                <Sidebar />
                <div className="main-content">
                    <div className="empty-state">
                        <div className="empty-icon">📄</div>
                        <h3>No Receipt Available</h3>
                        <p>You haven't voted in any election yet.</p>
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
                    <h1>Your Voting Receipt</h1>
                    <p>Proof that your vote is secured on the blockchain</p>
                </div>

                <div className="receipt-container">
                    <div className="receipt-card">
                        <div className="receipt-header">
                            <span className="receipt-icon">✅</span>
                            <h2>Vote Successfully Recorded</h2>
                        </div>

                        <div className="receipt-details">
                            <div className="receipt-field">
                                <label>Election</label>
                                <p>{receipt.electionTitle}</p>
                            </div>

                            <div className="receipt-field">
                                <label>Block Hash</label>
                                <p className="hash">{receipt.blockHash}</p>
                            </div>

                            <div className="receipt-field">
                                <label>Block Index</label>
                                <p>#{receipt.blockIndex}</p>
                            </div>

                            <div className="receipt-field">
                                <label>Voter Hash (Anonymous)</label>
                                <p className="hash">{receipt.voterHash}</p>
                            </div>

                            <div className="receipt-field">
                                <label>Timestamp</label>
                                <p>{new Date(receipt.timestamp).toLocaleString()}</p>
                            </div>
                        </div>

                        <div className="receipt-info">
                            <p>
                                ✅ This receipt proves that your vote was successfully recorded on the blockchain.
                                The block hash is unique and can be used to verify the integrity of your vote.
                            </p>
                        </div>

                        <button onClick={downloadReceipt} className="btn-download">
                            📥 Download Receipt
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VoteReceipt;
