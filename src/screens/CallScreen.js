import React, { useState } from 'react';
import { DEFAULT_APP_ID, DEFAULT_CHANNEL, DEFAULT_TOKEN } from '../config/agoraConfig';
import { useAgora } from '../hooks/useAgora';
import { JoinForm } from '../components/JoinForm';
import { CallView } from '../components/CallView';

/**
 * Main call screen – sirf Agora hook + components ko connect karta hai
 * Saari Agora logic src/hooks/useAgora.js mein hai
 */
export function CallScreen() {
  const [appId, setAppId] = useState(DEFAULT_APP_ID);
  const [channelId, setChannelId] = useState(DEFAULT_CHANNEL);
  const [token, setToken] = useState(DEFAULT_TOKEN);
  const [isVideoCall, setIsVideoCall] = useState(true);

  const {
    joined,
    remoteUids,
    isMuted,
    isVideoOff,
    error,
    setError,
    joinChannel,
    leaveChannel,
    toggleMute,
    toggleVideo,
    switchCamera,
  } = useAgora();

  const handleJoin = () => {
    joinChannel({
      appId,
      channelId,
      token,
      isVideoCall,
    });
  };

  const handleLeave = () => {
    leaveChannel(isVideoCall);
  };

  if (!joined) {
    return (
      <JoinForm
        appId={appId}
        setAppId={setAppId}
        channelId={channelId}
        setChannelId={setChannelId}
        token={token}
        setToken={setToken}
        isVideoCall={isVideoCall}
        setIsVideoCall={setIsVideoCall}
        error={error}
        onJoin={handleJoin}
      />
    );
  }

  return (
    <CallView
      isVideoCall={isVideoCall}
      channelId={channelId}
      remoteUids={remoteUids}
      isMuted={isMuted}
      isVideoOff={isVideoOff}
      onSwitchCamera={switchCamera}
      onToggleVideo={toggleVideo}
      onToggleMute={toggleMute}
      onLeave={handleLeave}
    />
  );
}
