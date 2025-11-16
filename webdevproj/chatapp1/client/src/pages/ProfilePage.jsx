import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext.jsx';


const ProfilePage = () => {
  const { authUser, updateProfile } = useContext(AuthContext);
 

  const [selectedImg, setSelectedImg] = useState(null);

   const navigate = useNavigate();
  const [selectedImg, setSelectedImg] = useState(null);
  const [name, setName] = useState(authUser.fullName );
  const [bio, setBio] = useState(authUser.bio);

  // Generate preview URL when image changes
  useEffect(() => {
    if (!selectedImg) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedImg);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImg]);

  // Helper to convert file to base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // let profileData = { fullName, bio };

    if (!selectedImg) {
      // const base64Image = await fileToBase64(selectedImg);
      
      await updateProfile({fullName:name,bio});
    navigate('/');
    return;
    }
    const reader=new FileReader();
    reader.readAsDataURL(selectedImg);
    reader.onload=async()=>{

      const base64Image=reader.result;
      await updateProfile({ProfilePic:base64Image,fullName:name,bio});
      navigate('/');

    }

    
  };

  if (!authUser) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cover bg-no-repeat flex items-center justify-center">
      <div className="w-5/6 max-w-2xl backdrop-blur-2xl text-gray-300 border-2 border-gray-600 flex items-center justify-between max-sm:flex-col-reverse rounded-lg">
        
        {/* Form Section */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-10 flex-1">
          <h3 className="text-lg">Profile details</h3>

          <label htmlFor="avatar" className="flex items-center gap-3 cursor-pointer">
            <input
              onChange={(e) => setSelectedImg(e.target.files[0])}
              type="file"
              id="avatar"
              accept=".png,.jpg,.jpeg"
              hidden
              aria-label="Upload profile picture"
            />
            <img
              src={previewUrl || authUser.profilePic || assets.avatar_icon}
              alt="User avatar"
              className="w-12 h-12 rounded-full object-cover"
            />
            Upload profile image
          </label>

          <input
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
            type="text"
            required
            placeholder="Your name"
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
          />

          <textarea
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            placeholder="Write profile bio"
            required
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
            rows={4}
          ></textarea>

          <button
            type="submit"
            className="bg-gradient-to-r from-purple-400 to-violet-600 text-white p-2 rounded-full text-lg cursor-pointer"
          >
            Save
          </button>
        </form>

        {/* Preview / Logo Section */}
        <img
          className={`max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10 $
            {selectedImg && 'rounded-full'}`}
          src={ authUser?.profilePic ||assets.logo_icon}
          alt=""
        />
      </div>
    </div>
  );
};

export default ProfilePage;
