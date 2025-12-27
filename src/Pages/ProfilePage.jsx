import React, { useState } from 'react';
import { User, Lock, Camera, Edit2, Save, X, Zap, Trophy, Target, Calendar, MapPin, Phone, Mail } from 'lucide-react';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  
  const [profileData, setProfileData] = useState({
    name: 'Kavan Bakori',
    WRONo: 'ABC123XY',
    currentLevel: 'Foundation',
    mobileNo: '9876543210',
    examPeriod: 'Jan-30th',
    birthDate: '2005-05-15',
    city: 'Mumbai',
    state: 'Maharashtra',
    gender: 'Male',
    email: 'kavan@matiks.com'
  });

  const [editData, setEditData] = useState(profileData);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const stats = [
    { icon: Trophy, label: 'Wins', value: '24', color: 'emerald' },
    { icon: Target, label: 'Accuracy', value: '87%', color: 'emerald' },
    { icon: Zap, label: 'Rank', value: '#1012', color: 'emerald' }
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordSubmit = () => {
    if (passwordData.newPassword === passwordData.confirmPassword) {
      alert('Password changed successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsChangingPassword(false);
    } else {
      alert('Passwords do not match!');
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="bg-[#242424] rounded-2xl p-6 md:p-8 mb-6 border border-gray-800">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Image */}
            <div className="relative group">
              <div className="w-32 h-32 rounded-full bg-[#2a2a2a] border-4 border-emerald-500 overflow-hidden flex items-center justify-center">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-16 h-16 text-gray-500" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-emerald-500 hover:bg-emerald-600 p-2 rounded-full cursor-pointer transition-all transform hover:scale-110">
                <Camera className="w-5 h-5 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-1">{profileData.name}</h1>
                  <p className="text-gray-400">WRO No: {profileData.WRONo}</p>
                </div>
                <button
                  onClick={isEditing ? handleSave : handleEdit}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg transition-all flex items-center gap-2"
                >
                  {isEditing ? (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  ) : (
                    <>
                      <Edit2 className="w-4 h-4" />
                      Edit Profile
                    </>
                  )}
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-[#2a2a2a] rounded-xl p-4 border border-gray-800">
                    <stat.icon className={`w-6 h-6 text-${stat.color}-500 mb-2 mx-auto md:mx-0`} />
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {isEditing && (
            <button
              onClick={handleCancel}
              className="mt-4 bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-all flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info Section */}
          <div className="lg:col-span-2 bg-[#242424] rounded-2xl p-6 border border-gray-800">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-500" />
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={editData.name}
                    onChange={handleChange}
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800">{profileData.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={editData.email}
                    onChange={handleChange}
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    {profileData.email}
                  </p>
                )}
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Mobile Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="mobileNo"
                    value={editData.mobileNo}
                    onChange={handleChange}
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    {profileData.mobileNo}
                  </p>
                )}
              </div>

              {/* Birth Date */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Birth Date</label>
                {isEditing ? (
                  <input
                    type="date"
                    name="birthDate"
                    value={editData.birthDate}
                    onChange={handleChange}
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    {new Date(profileData.birthDate).toLocaleDateString('en-IN', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                )}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">City</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="city"
                    value={editData.city}
                    onChange={handleChange}
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    {profileData.city}
                  </p>
                )}
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">State</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="state"
                    value={editData.state}
                    onChange={handleChange}
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800">{profileData.state}</p>
                )}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Gender</label>
                {isEditing ? (
                  <select
                    name="gender"
                    value={editData.gender}
                    onChange={handleChange}
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800">{profileData.gender}</p>
                )}
              </div>

              {/* Exam Period */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Exam Period</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="examPeriod"
                    value={editData.examPeriod}
                    onChange={handleChange}
                    placeholder="e.g., Jan-30th"
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                ) : (
                  <p className="text-white bg-[#2a2a2a] rounded-lg px-4 py-3 border border-gray-800">{profileData.examPeriod}</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Level */}
            <div className="bg-[#242424] rounded-2xl p-6 border border-gray-800">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-500" />
                Current Level
              </h2>
              {isEditing ? (
                <select
                  name="currentLevel"
                  value={editData.currentLevel}
                  onChange={handleChange}
                  className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Foundation">Foundation</option>
                  <option disabled style={{ backgroundColor: "#111", color: "#4ade80", fontWeight: "600" }}>
                    ── Intermediate ──
                  </option>
                  <option value="Intermediate-A1" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Intermediate – G1
                  </option>
                  <option value="Intermediate-A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Intermediate – G2
                  </option>
                  <option value="Intermediate-A1&A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Intermediate – (G1 + G2)
                  </option>
                  <option disabled style={{ backgroundColor: "#111", color: "#4ade80", fontWeight: "600" }}>
                    ── Final ──
                  </option>
                  <option value="Final-A1" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Final – G1
                  </option>
                  <option value="Final-A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Final – G2
                  </option>
                  <option value="Final-A1&A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Final – (G1 + G2)
                  </option>
                </select>
              ) : (
                <div className="bg-emerald-500 rounded-xl p-4 text-center">
                  <p className="text-white font-bold text-lg">{profileData.currentLevel}</p>
                </div>
              )}
            </div>

            {/* Change Password */}
            <div className="bg-[#242424] rounded-2xl p-6 border border-gray-800">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-500" />
                Security
              </h2>
              
              {!isChangingPassword ? (
                <button
                  onClick={() => setIsChangingPassword(true)}
                  className="w-full bg-[#2a2a2a] hover:bg-[#333] text-white py-3 rounded-lg transition-all border border-gray-700"
                >
                  Change Password
                </button>
              ) : (
                <div className="space-y-4">
                  <input
                    type="password"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="Current Password"
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="New Password"
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Confirm Password"
                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handlePasswordSubmit}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg transition-all"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => {
                        setIsChangingPassword(false);
                        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                      }}
                      className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;