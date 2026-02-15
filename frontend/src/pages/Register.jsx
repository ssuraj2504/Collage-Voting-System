import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'voter',
        collegeId: '',
        department: '',
        year: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate voter fields
        if (formData.role === 'voter' && (!formData.collegeId || !formData.department || !formData.year)) {
            setError('Please fill in all student information');
            return;
        }

        setLoading(true);

        const userData = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            role: formData.role,
        };

        if (formData.role === 'voter') {
            userData.collegeId = formData.collegeId;
            userData.department = formData.department;
            userData.year = parseInt(formData.year);
        }

        const result = await register(userData);

        if (result.success) {
            // Redirect based on role
            if (formData.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/voter/dashboard');
            }
        } else {
            setError(result.message);
        }

        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-card register-card">
                <div className="auth-header">
                    <div className="logo">
                        <div className="logo-icon">🗳️</div>
                        <h1>Secure Voting</h1>
                    </div>
                    <p className="tagline">Join the Digital Democracy</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <h2>Create Account</h2>
                    <p className="form-subtitle">Register to participate in elections</p>

                    {error && <div className="error-message">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="role">Account Type</label>
                        <select
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                        >
                            <option value="voter">Student Voter</option>
                            <option value="admin">Administrator</option>
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="you@college.edu"
                            />
                        </div>
                    </div>

                    {formData.role === 'voter' && (
                        <>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="collegeId">College ID</label>
                                    <input
                                        type="text"
                                        id="collegeId"
                                        name="collegeId"
                                        value={formData.collegeId}
                                        onChange={handleChange}
                                        required
                                        placeholder="STU12345"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="department">Department</label>
                                    <input
                                        type="text"
                                        id="department"
                                        name="department"
                                        value={formData.department}
                                        onChange={handleChange}
                                        required
                                        placeholder="Computer Science"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="year">Year</label>
                                <select
                                    id="year"
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Year</option>
                                    <option value="1">1st Year</option>
                                    <option value="2">2nd Year</option>
                                    <option value="3">3rd Year</option>
                                    <option value="4">4th Year</option>
                                </select>
                            </div>
                        </>
                    )}

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="Min. 6 characters"
                                minLength="6"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                placeholder="Re-enter password"
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                    <p className="auth-link">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </form>

                <div className="auth-footer">
                    <div className="security-badge">
                        <span className="badge-icon">🔒</span>
                        <span>Your data is encrypted and secured</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
