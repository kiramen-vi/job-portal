import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/users/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
      setFormData({
        ...res.data,
        education: res.data.education || {},
        experience: res.data.experience || {},
      });
    } catch (err) {
      console.error('Error fetching profile:', err);
      localStorage.removeItem('token');
      navigate('/');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const [section, field] = name.split('.');

    if (field) {
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put('http://localhost:5000/api/users/profile', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
      setEditMode(false);
    } catch (err) {
      console.error('Update error:', err);
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!user) return <p className="text-center mt-10 text-black">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-white font-sans">
      
      <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">Profile</h1>
        <div className="flex gap-4 items-center">
          <a href="/" className="hover:underline hover:text-blue-200 transition">Home</a>
          <a href="/jobs" className="hover:underline hover:text-blue-200 transition">Jobs</a>
          <input
            type="text"
            placeholder="Search jobs..."
            className="px-3 py-1 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </nav>

     
      <div className="flex flex-col lg:flex-row gap-6 p-6">
        
        <aside className="bg-white rounded-xl shadow-lg p-6 w-full lg:w-1/3 border border-blue-200">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-bold mb-4 shadow">
              {user.name?.charAt(0)}
            </div>
            <h2 className="text-xl font-semibold text-black">{user.name}</h2>
            <p className="text-black">{user.email}</p>
            <p className="text-black">{user.phone || '0000000000'}</p>
            <a href={user.portfolio || '#'} className="text-blue-500 hover:text-blue-700 underline mt-2 transition">
              {user.portfolio || 'Portfolio'}
            </a>
            <a href={user.social || '#'} className="text-blue-500 hover:text-blue-700 underline transition">
              {user.social || 'Social Link'}
            </a>
          </div>
          <div className="mt-6 space-y-3 w-full">
            <button 
              onClick={() => setEditMode(true)} 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition shadow-md"
            >
              Edit Profile
            </button>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition shadow-md">
              Application Status
            </button>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition shadow-md">
              Saved Jobs
            </button>
            <button 
              onClick={handleLogout} 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition shadow-md"
            >
              Logout
            </button>
          </div>
        </aside>

        
        <main className="bg-white rounded-xl shadow-lg p-6 w-full lg:w-2/3 border border-blue-200">
          <h2 className="text-2xl font-bold mb-6 text-black">Profile Details</h2>

          {editMode ? (
            <form onSubmit={handleUpdate} className="space-y-4">
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <input 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="Name" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="Email" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="phone" 
                value={formData.phone} 
                onChange={handleChange} 
                placeholder="Phone" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="portfolio" 
                value={formData.portfolio || ''} 
                onChange={handleChange} 
                placeholder="Portfolio URL" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="social" 
                value={formData.social || ''} 
                onChange={handleChange} 
                placeholder="Social Link" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <textarea 
                name="skills" 
                value={formData.skills || ''} 
                onChange={handleChange} 
                placeholder="Skills" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />

              
              <h3 className="text-lg font-semibold text-blue-700 mt-6">🎓 Education</h3>
              <input 
                name="education.college" 
                value={formData.education?.college || ''} 
                onChange={handleChange} 
                placeholder="College Name" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="education.subject" 
                value={formData.education?.subject || ''} 
                onChange={handleChange} 
                placeholder="Subject" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="education.achievements" 
                value={formData.education?.achievements || ''} 
                onChange={handleChange} 
                placeholder="Achievements" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="education.year" 
                value={formData.education?.year || ''} 
                onChange={handleChange} 
                placeholder="Year" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />

             
              <h3 className="text-lg font-semibold text-blue-700 mt-6">💼 Experience</h3>
              <input 
                name="experience.company" 
                value={formData.experience?.company || ''} 
                onChange={handleChange} 
                placeholder="Company Name" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="experience.position" 
                value={formData.experience?.position || ''} 
                onChange={handleChange} 
                placeholder="Position" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="experience.achievements" 
                value={formData.experience?.achievements || ''} 
                onChange={handleChange} 
                placeholder="Achievements" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
              <input 
                name="experience.year" 
                value={formData.experience?.year || ''} 
                onChange={handleChange} 
                placeholder="Year" 
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />

              <div className="flex gap-4 mt-6">
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md transition"
                >
                  Save
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditMode(false)} 
                  className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-md shadow-md transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <section className="mb-6">
                <h3 className="text-lg font-semibold text-blue-700 mb-2"> EDUCATION</h3>
                <p className="text-black"><strong>College:</strong> {user.education?.college || 'Not provided'}</p>
                <p className="text-black"><strong>Subject:</strong> {user.education?.subject || 'Not provided'}</p>
                <p className="text-black"><strong>Achievements:</strong> {user.education?.achievements || 'Not provided'}</p>
                <p className="text-black"><strong>Year:</strong> {user.education?.year || 'Not provided'}</p>
              </section>

              <section className="mb-6">
                <h3 className="text-lg font-semibold text-blue-700 mb-2"> EXPERIENCE</h3>
                <p className="text-black"><strong>Company:</strong> {user.experience?.company || 'Not provided'}</p>
                <p className="text-black"><strong>Position:</strong> {user.experience?.position || 'Not provided'}</p>
                <p className="text-black"><strong>Achievements:</strong> {user.experience?.achievements || 'Not provided'}</p>
                <p className="text-black"><strong>Year:</strong> {user.experience?.year || 'Not provided'}</p>
              </section>

              <section className="mb-6">
                <h3 className="text-lg font-semibold text-blue-700 mb-2"> SKILLS</h3>
                <p className="text-black">{user.skills || 'Not provided'}</p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-blue-700 mb-2"> LINKS</h3>
                <p className="text-black">
                  <strong>Portfolio:</strong> 
                  <a href={user.portfolio || '#'} className="text-blue-500 hover:text-blue-700 underline ml-1 transition">
                    {user.portfolio || 'Not provided'}
                  </a>
                </p>
                <p className="text-black">
                  <strong>Social:</strong> 
                  <a href={user.social || '#'} className="text-blue-500 hover:text-blue-700 underline ml-1 transition">
                    {user.social || 'Not provided'}
                  </a>
                </p>
              </section>
            </>
          )}
        </main>
      </div>

      
      <footer className="bg-blue-700 text-white text-center py-6 mt-10 shadow-inner">
  <p className="text-sm text-blue-100">
    © {new Date().getFullYear()} JobPortal. All rights reserved.
  </p>
</footer>
    </div>
  );
};

export default Profile;