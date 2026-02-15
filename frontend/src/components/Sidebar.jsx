import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout, isAdmin } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const adminLinks = [
        { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
        { path: '/admin/create-election', label: 'Create Election', icon: '➕' },
        { path: '/admin/manage-elections', label: 'Manage Elections', icon: '⚙️' },
        { path: '/admin/blockchain', label: 'Blockchain', icon: '⛓️' },
        { path: '/admin/results', label: 'Results', icon: '📈' },
    ];

    const voterLinks = [
        { path: '/voter/dashboard', label: 'Dashboard', icon: '🏠' },
        { path: '/voter/elections', label: 'Elections', icon: '🗳️' },
        { path: '/voter/receipt', label: 'My Receipt', icon: '📄' },
    ];

    const links = isAdmin() ? adminLinks : voterLinks;

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <span className="logo-icon">🗳️</span>
                    <h2>SecureVote</h2>
                </div>
                <p className="sidebar-subtitle">Blockchain Voting</p>
            </div>

            <div className="sidebar-user">
                <div className="user-avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                    <h3>{user?.name}</h3>
                    <span className={`user-role ${user?.role}`}>
                        {user?.role === 'admin' ? '👑 Admin' : '🎓 Voter'}
                    </span>
                </div>
            </div>

            <nav className="sidebar-nav">
                {links.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{link.icon}</span>
                        <span className="nav-label">{link.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button onClick={handleLogout} className="btn-logout">
                    <span>🚪</span>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
