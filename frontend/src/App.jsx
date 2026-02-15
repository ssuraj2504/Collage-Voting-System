import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateElection from './pages/admin/CreateElection';
import ManageElections from './pages/admin/ManageElections';
import BlockchainViewer from './pages/admin/BlockchainViewer';
import ViewResults from './pages/admin/ViewResults';
import VoterDashboard from './pages/voter/VoterDashboard';
import VoteNow from './pages/voter/VoteNow';
import VoteReceipt from './pages/voter/VoteReceipt';

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/create-election"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <CreateElection />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/manage-elections"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <ManageElections />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/blockchain"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <BlockchainViewer />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/results"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <ViewResults />
                            </ProtectedRoute>
                        }
                    />

                    {/* Voter Routes */}
                    <Route
                        path="/voter/dashboard"
                        element={
                            <ProtectedRoute>
                                <VoterDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/voter/elections"
                        element={
                            <ProtectedRoute>
                                <VoterDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/voter/vote/:electionId"
                        element={
                            <ProtectedRoute>
                                <VoteNow />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/voter/receipt"
                        element={
                            <ProtectedRoute>
                                <VoteReceipt />
                            </ProtectedRoute>
                        }
                    />

                    {/* Default Redirect */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
