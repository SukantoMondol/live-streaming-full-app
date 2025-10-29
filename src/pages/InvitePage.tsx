import React, { useState } from 'react';

interface InvitePageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const InvitePage: React.FC<InvitePageProps> = ({ onNavigate: _onNavigate, onBack }) => {
  const [showInvitePopup, setShowInvitePopup] = useState(true);
  const invitationCode = 'XXXXXX';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(invitationCode);
    // Could add a toast notification here
  };

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #F5F5F5 0%, #E8E8E8 100%)'
      }}
    >
      {/* Header */}
      <div className="pt-12 px-6 pb-4 relative z-10">
        <div className="flex items-center justify-between">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          {/* Title */}
          <h1 className="text-black text-lg font-semibold">Invite</h1>
          
          {/* Empty space */}
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto">
        {/* Invite Button */}
        <button
          onClick={() => setShowInvitePopup(true)}
          className="w-full py-4 rounded-xl text-white font-bold text-lg mb-4 shadow-lg"
          style={{
            background: 'linear-gradient(90deg, #4A90E2 0%, #357ABD 100%)'
          }}
        >
          Invite
        </button>

        {/* Invitation Code Box */}
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="flex-1 flex items-center justify-between px-4 py-3 rounded-xl shadow-sm"
            style={{
              background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 100%)'
            }}
          >
            <div className="flex items-center gap-2">
              <span className="text-black text-sm font-medium">My Invitation code:</span>
              <span className="text-black font-bold">{invitationCode}</span>
            </div>
            <button
              onClick={copyToClipboard}
              className="w-6 h-6 flex items-center justify-center"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
              </svg>
            </button>
          </div>
          
          {/* Rules Button */}
          <button
            onClick={() => {/* Show rules */}}
            className="px-4 py-3 rounded-xl text-white font-semibold shadow-sm"
            style={{
              background: 'linear-gradient(90deg, #FF4444 0%, #CC0000 100%)'
            }}
          >
            Rules
          </button>
        </div>

        {/* Register Invite Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white rounded-xl p-4 shadow-sm text-center">
              <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-2 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" fill="#999"/>
                </svg>
              </div>
              <p className="text-gray-700 text-xs font-medium">Register Invite</p>
            </div>
          ))}
        </div>

        {/* Placeholder Text */}
        <div className="mb-6">
          <p className="text-gray-600 text-sm leading-relaxed">
            Lorem ipsum is simply dummy Lorem is simply dummy Lorem is simply dummy
          </p>
        </div>

        {/* My Invitations Section */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-black text-lg font-bold mb-4">My Invitations</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Lorem ipsum is simply dummy Lorem
          </p>
        </div>
      </div>

      {/* Invite user Popup Overlay */}
      {showInvitePopup && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-end">
          <div 
            className="w-full rounded-t-3xl p-6 pb-8"
            style={{
              background: 'linear-gradient(180deg, #F5F5F5 0%, #E8E8E8 100%)'
            }}
          >
            {/* Title */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-black text-xl font-bold">Invite user</h2>
              <button
                onClick={() => setShowInvitePopup(false)}
                className="w-8 h-8 flex items-center justify-center"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Share To Subtitle */}
            <h3 className="text-gray-700 text-base font-semibold mb-4">Share To</h3>

            {/* Share Options */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {/* Copy Link */}
              <div className="flex flex-col items-center">
                <button className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center mb-2 shadow-md">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                  </svg>
                </button>
                <span className="text-gray-700 text-xs text-center">Copy Link</span>
              </div>

              {/* Image Sharing */}
              <div className="flex flex-col items-center">
                <button className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center mb-2 shadow-md">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21,15 16,10 5,21"/>
                  </svg>
                </button>
                <span className="text-gray-700 text-xs text-center">Image Sharing</span>
              </div>

              {/* WhatsApp */}
              <div className="flex flex-col items-center">
                <button className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mb-2 shadow-md">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </button>
                <span className="text-gray-700 text-xs text-center">WhatsApp</span>
              </div>

              {/* Facebook */}
              <div className="flex flex-col items-center">
                <button className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mb-2 shadow-md">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
                <span className="text-gray-700 text-xs text-center">Facebook</span>
              </div>
            </div>

            {/* Invite Now Button */}
            <button
              onClick={() => setShowInvitePopup(false)}
              className="w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg mt-2"
              style={{
                background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 100%)'
              }}
            >
              Invite Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvitePage;

