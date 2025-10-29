import React, { useState } from 'react';
import FooterBar from '../components/FooterBar';

interface RewardsPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const RewardsPage: React.FC<RewardsPageProps> = ({ onNavigate, onBack }) => {
  const [activeTab, setActiveTab] = useState('Task');

  const tasks = [
    {
      title: 'call match 0/1',
      description: 'Complete 1 random call matches for more than 1 minutes',
      reward: '100',
      status: 'claimed',
    },
    {
      title: 'Friend interaction 0/1',
      description: 'Send 5 messages to each other with friends',
      reward: '50',
      status: 'go',
    },
    {
      title: 'To attend a party 0/1',
      description: 'Speak for more than 1 minutes in the party room',
      reward: '100',
      status: 'go',
    },
    {
      title: 'invite Friend 0/1',
      description: 'invite friend when they join app with your refrence you get extra',
      reward: '200',
      status: 'go',
    },
    {
      title: 'invite Friend 0/1',
      description: 'invite friend when they join app & top-up 15k with your reference you get extra',
      reward: '1000',
      status: 'go',
    },
  ];

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #D4F4DD 0%, #E8D5FF 50%, #F5F5F5 100%)'
      }}
    >
      {/* Header */}
      <div className="pt-12 px-6 pb-4">
        <div className="flex items-center justify-between mb-4">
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
          <h1 className="text-black text-lg font-bold">Rewards</h1>
          
          {/* Empty space */}
          <div className="w-8 h-8" />
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('Task')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-semibold ${
              activeTab === 'Task'
                ? 'text-white'
                : 'bg-gray-200 text-gray-600'
            }`}
            style={
              activeTab === 'Task'
                ? {
                    background: 'linear-gradient(90deg, #FF6B9D 0%, #9B59B6 100%)'
                  }
                : {}
            }
          >
            Task
          </button>
          <button
            onClick={() => setActiveTab('Host Reward')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-semibold ${
              activeTab === 'Host Reward'
                ? 'text-white border-2'
                : 'bg-gray-200 text-gray-600'
            }`}
            style={
              activeTab === 'Host Reward'
                ? {
                    background: '#4CAF50',
                    borderColor: '#9B59B6'
                  }
                : {}
            }
          >
            Host Reward
          </button>
          <button
            onClick={() => setActiveTab('Invite')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-semibold ${
              activeTab === 'Invite'
                ? 'text-white'
                : 'bg-gray-200 text-gray-600'
            }`}
            style={
              activeTab === 'Invite'
                ? {
                    background: 'linear-gradient(90deg, #FF6B9D 0%, #9B59B6 100%)'
                  }
                : {}
            }
          >
            Invite
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-24 overflow-y-auto">
        {/* Countdown Timer */}
        {activeTab === 'Task' && (
          <>
            <div className="mb-4">
              <div 
                className="inline-block px-4 py-2 rounded-full text-white text-sm font-semibold"
                style={{
                  background: 'linear-gradient(90deg, #9B59B6 0%, #8E44AD 100%)'
                }}
              >
                23:59:50
              </div>
            </div>

            {/* Require Section */}
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-black text-lg font-bold">Require</h3>
                  <span className="text-pink-500">💎</span>
                  <span className="text-black font-semibold">x50</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4">Need to be completed in 3 days</p>
              
              {/* Progress Bar Section */}
              <div className="relative mb-4">
                {/* Progress Bar Line */}
                <div className="relative h-2 bg-gray-200 rounded-full mb-12">
                  <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full" style={{ width: '10%' }}></div>
                  
                  {/* Markers */}
                  <div className="absolute left-0 top-6 text-xs text-gray-600">10</div>
                  <div className="absolute left-1/3 top-6 text-xs text-gray-600" style={{ transform: 'translateX(-50%)' }}>20</div>
                  <div className="absolute left-2/3 top-6 text-xs text-gray-600" style={{ transform: 'translateX(-50%)' }}>30</div>
                </div>

                {/* Treasure Chests */}
                <div className="relative">
                  {/* Day 1 Chest */}
                  <div className="absolute left-0 top-0">
                    <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📦</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1 text-center">Day 1</p>
                  </div>

                  {/* Day 2 Chest */}
                  <div className="absolute left-1/3 top-0" style={{ transform: 'translateX(-50%)' }}>
                    <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📦</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1 text-center">Day 2</p>
                  </div>

                  {/* Day 3 Chest */}
                  <div className="absolute left-2/3 top-0" style={{ transform: 'translateX(-50%)' }}>
                    <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📦</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1 text-center">Day 3</p>
                  </div>

                  {/* Large Ornate Chest on Right */}
                  <div className="absolute right-0 top-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-3xl">👑</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reward Items Display */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-300 to-purple-400 rounded-xl flex items-center justify-center mb-2 mx-auto">
                  <span className="text-3xl">🚀</span>
                </div>
                <p className="text-xs text-gray-700">Decor - Star Trek</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-xl flex items-center justify-center mb-2 mx-auto">
                  <span className="text-3xl">🏍️</span>
                </div>
                <p className="text-xs text-gray-700">Bike Fire</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-red-300 to-red-500 rounded-xl flex items-center justify-center mb-2 mx-auto">
                  <span className="text-3xl">🏎️</span>
                </div>
                <p className="text-xs text-gray-700">Ferrari car</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-300 to-yellow-400 rounded-xl flex items-center justify-center mb-2 mx-auto">
                  <span className="text-3xl">👑</span>
                </div>
                <p className="text-xs text-gray-700">Goddess Crown</p>
              </div>
            </div>

            {/* Day Task Section */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-4">
              <h3 className="text-black text-lg font-bold">Day Task</h3>
                <div className="flex items-center gap-1">
                  <span className="text-gray-600 text-sm">Obtained today:</span>
                  <span className="text-pink-500">💎</span>
                  <span className="text-gray-700 font-semibold">x0</span>
                </div>
              </div>

              {/* Task Cards */}
              <div className="space-y-3">
                {tasks.map((task, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="text-black font-semibold text-sm mb-1">{task.title}</h4>
                        <p className="text-gray-600 text-xs leading-relaxed">{task.description}</p>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <span className="text-pink-500">💎</span>
                        <span className="text-black font-bold">x{task.reward}</span>
                      </div>
                    </div>
                    <button
                      className={`w-full py-2 rounded-lg text-white font-semibold text-sm ${
                        task.status === 'claimed'
                          ? 'bg-green-500'
                          : 'bg-purple-500'
                      }`}
                    >
                      {task.status === 'claimed' ? 'Claimed' : 'Go'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Host Reward Tab Content */}
        {activeTab === 'Host Reward' && (
          <div className="space-y-4">
            {/* Diamond Conversion Rate Banner */}
            <div 
              className="w-full py-3 px-4 rounded-xl text-center"
              style={{
                background: 'linear-gradient(90deg, #9B59B6 0%, #8E44AD 100%)'
              }}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-white font-semibold">10,000</span>
                <span className="text-yellow-400 text-xl">💰</span>
                <span className="text-white font-semibold">= 1$</span>
              </div>
            </div>

            {/* Income and Upgrade Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-gray-500 text-xs mb-1">(June 10- June 16)</p>
                  <p className="text-black font-semibold">Income in the past 7 days</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 text-xs mb-1">Today Hourly Salary</p>
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-yellow-500 text-lg">💰</span>
                    <span className="text-black font-bold text-lg">1000</span>
                  </div>
                </div>
              </div>

              {/* Upgrade Section */}
              <div className="mt-6">
                <h4 className="text-black font-semibold mb-4">Upgrade to</h4>
                
                {/* Salary Tiers Progress Bar */}
                <div className="relative mb-6">
                  {/* Progress Bar Background */}
                  <div className="relative h-12 bg-gray-100 rounded-full flex items-center px-2">
                    {/* Filled Progress */}
                    <div 
                      className="absolute left-0 top-0 h-full rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #FFA500 0%, #FF8C00 100%)',
                        width: '25%'
                      }}
                    ></div>
                    
                    {/* Salary Tiers */}
                    <div className="relative w-full flex justify-between items-center z-10">
                      {/* 1000/H - Selected */}
                      <div className="flex flex-col items-center">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                          style={{
                            background: 'linear-gradient(90deg, #FFA500 0%, #FF8C00 100%)'
                          }}
                        >
                          <span className="text-yellow-200">💰</span>
                        </div>
                        <span className="text-xs font-semibold mt-1">1000/H</span>
                      </div>

                      {/* 2000/H */}
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold bg-gray-200">
                          <span className="text-yellow-600">💰</span>
                        </div>
                        <span className="text-xs font-semibold mt-1">2000/H</span>
                      </div>

                      {/* 2500/H */}
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold bg-gray-200">
                          <span className="text-yellow-600">💰</span>
                        </div>
                        <span className="text-xs font-semibold mt-1">2500/H</span>
                      </div>

                      {/* 3500/H */}
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold bg-gray-200">
                          <span className="text-yellow-600">💰</span>
                        </div>
                        <span className="text-xs font-semibold mt-1">3500/H</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tomorrow Level Up */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm">Tomorrow Level up need</span>
                  <span className="text-yellow-500">💰</span>
                  <span className="text-black font-bold">99000</span>
                </div>
              </div>
            </div>

            {/* Live Duration and Claim Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-black font-semibold mb-4">Start live to get salary</h4>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#9B59B6">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-black font-medium">Today Live Duration 60 minutes</p>
                  {/* Progress Bar */}
                  <div className="mt-2">
                    <div className="h-2 bg-gray-200 rounded-full">
                      <div className="h-full bg-gradient-to-r from-purple-400 to-blue-400 rounded-full" style={{ width: '0%' }}></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">0/60Mins</p>
                  </div>
                </div>
                <button
                  className="px-6 py-3 bg-gray-300 text-gray-600 rounded-xl font-semibold text-sm"
                  disabled
                >
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-600">💰</span>
                    <span>Claim</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Please Notice Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
              <h4 className="text-black font-bold text-lg mb-4">Please Notice:</h4>
              
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">1.</span>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    Your total countable income in the past 7 days = your current task level = your hourly basic salary ratio for that day. 10000 diamonds = 1 US dollar.
                  </p>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">2.</span>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    The total countable income of the past 7 days = the income you received from gifts and private video chats, including gold coin gifts and silver coin gifts. Other rewards, task rewards and game tips will not be counted.
                  </p>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">3.</span>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    The increase in your count income today will change your task level for the next day, but will not change your task level and hourly salary ratio for today.
                  </p>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">4.</span>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    Your task will be refreshed after task timer count down. Timer will follow Singapore Time Zone UTC +1.
                  </p>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">5.</span>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    The accumulative time of the task of receiving your basic salary is only calculated according to the time you have started the single-player live broadcast. The party room duration is not counted.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Invite Tab Content */}
        {activeTab === 'Invite' && (
          <div className="text-center py-12">
            <p className="text-gray-600">Invite content coming soon</p>
          </div>
        )}
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default RewardsPage;

