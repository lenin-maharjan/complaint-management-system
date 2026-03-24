// frontend/src/pages/Profile.jsx
// User Profile Page with Profile Image Upload

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import '../styles/Profile.css';

const Profile = () => {
    const navigate = useNavigate();
    const { user, logout, updateProfileImage } = useAuth();
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            setError('Only image files are allowed (jpg, jpeg, png, gif, webp)');
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            setError('File size must be less than 5MB');
            return;
        }

        setError('');
        setSelectedFile(file);

        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleUploadImage = async (e) => {
        e.preventDefault();

        if (!selectedFile) {
            setError('Please select a file first');
            return;
        }

        setUploading(true);
        setError('');
        setSuccess('');

        try {
            const formData = new FormData();
            formData.append('file', selectedFile);

            const response = await api.post('/upload/profile-image', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                updateProfileImage(response.data.profileImage);
                setSuccess('Profile image uploaded successfully!');
                setSelectedFile(null);
                setPreview(null);
                setTimeout(() => setSuccess(''), 3000);
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Upload failed';
            setError(message);
        } finally {
            setUploading(false);
        }
    };

    const handleDeleteImage = async () => {
        if (window.confirm('Are you sure you want to delete your profile image?')) {
            setLoading(true);
            try {
                const response = await api.delete('/upload/profile-image');
                if (response.data.success) {
                    updateProfileImage(null);
                    setSuccess('Profile image deleted successfully!');
                    setTimeout(() => setSuccess(''), 3000);
                }
            } catch (error) {
                setError('Failed to delete profile image');
            } finally {
                setLoading(false);
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) {
        return null;
    }

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h1>My Profile</h1>
                <button className="btn btn-logout" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="profile-content">
                {/* Profile Image Section */}
                <div className="profile-image-section">
                    <div className="profile-image-container">
                        {preview || user?.profileImage ? (
                            <img
                                src={preview || `http://localhost:5000${user.profileImage}`}
                                alt="Profile"
                                className="profile-image"
                            />
                        ) : (
                            <div className="profile-image-placeholder">
                                <svg
                                    width="100"
                                    height="100"
                                    viewBox="0 0 100 100"
                                    fill="none"
                                >
                                    <circle cx="50" cy="50" r="50" fill="#e0e0e0" />
                                    <circle cx="50" cy="30" r="15" fill="#999" />
                                    <ellipse cx="50" cy="70" rx="25" ry="20" fill="#999" />
                                </svg>
                            </div>
                        )}
                    </div>

                    <div className="upload-section">
                        <form onSubmit={handleUploadImage} className="upload-form">
                            <div className="file-input-wrapper">
                                <input
                                    type="file"
                                    id="file-input"
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                    disabled={uploading}
                                />
                                <label htmlFor="file-input" className="file-label">
                                    {selectedFile ? selectedFile.name : 'Choose Image'}
                                </label>
                            </div>

                            <div className="upload-buttons">
                                {selectedFile && (
                                    <>
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={uploading}
                                        >
                                            {uploading ? 'Uploading...' : 'Upload Image'}
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() => {
                                                setSelectedFile(null);
                                                setPreview(null);
                                            }}
                                            disabled={uploading}
                                        >
                                            Cancel
                                        </button>
                                    </>
                                )}
                            </div>
                        </form>

                        {user?.profileImage && !selectedFile && (
                            <button
                                className="btn btn-danger"
                                onClick={handleDeleteImage}
                                disabled={loading}
                            >
                                Delete Current Image
                            </button>
                        )}

                        <div className="file-info">
                            <p>
                                <strong>Allowed formats:</strong> JPG, PNG, GIF, WebP
                            </p>
                            <p>
                                <strong>Max size:</strong> 5MB
                            </p>
                        </div>
                    </div>
                </div>

                {/* User Information Section */}
                <div className="profile-info-section">
                    <h2>User Information</h2>
                    <div className="info-grid">
                        <div className="info-item">
                            <label>Name</label>
                            <p>{user.name}</p>
                        </div>

                        <div className="info-item">
                            <label>Email</label>
                            <p>{user.email}</p>
                        </div>

                        <div className="info-item">
                            <label>Role</label>
                            <p className="role-badge">{user.role}</p>
                        </div>

                        <div className="info-item">
                            <label>User ID</label>
                            <p className="monospace">{user._id}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
