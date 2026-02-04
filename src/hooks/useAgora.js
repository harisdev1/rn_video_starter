/**
 * Agora "service" – saari Agora logic ek jagah (jaise Flutter mein service)
 * Hook use karke state + methods expose karte hain
 */
import { useState, useRef, useEffect } from 'react';
import {
  createAgoraRtcEngine,
  ChannelProfileType,
  ClientRoleType,
} from 'react-native-agora';
import { requestCameraAndAudioPermissions } from '../utils/permissions';

export function useAgora() {
  const [joined, setJoined] = useState(false);
  const [remoteUids, setRemoteUids] = useState([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [error, setError] = useState('');
  const engineRef = useRef(null);

  const joinChannel = async ({ appId, channelId, token, isVideoCall }) => {
    setError('');
    if (!appId?.trim()) {
      setError('Please enter your Agora App ID');
      return;
    }
    if (!channelId?.trim()) {
      setError('Please enter a channel name');
      return;
    }
    const ok = await requestCameraAndAudioPermissions();
    if (!ok) {
      setError('Camera and microphone permissions are required');
      return;
    }
    try {
      const engine = createAgoraRtcEngine();
      engineRef.current = engine;

      engine.initialize({
        appId: appId.trim(),
        channelProfile: ChannelProfileType.ChannelProfileCommunication,
      });

      const handler = {
        onJoinChannelSuccess: () => {
          setJoined(true);
          setError('');
        },
        onLeaveChannel: () => {
          setJoined(false);
          setRemoteUids([]);
        },
        onUserJoined: (connection, remoteUid) => {
          setRemoteUids((prev) => (prev.includes(remoteUid) ? prev : [...prev, remoteUid]));
        },
        onUserOffline: (connection, remoteUid) => {
          setRemoteUids((prev) => prev.filter((uid) => uid !== remoteUid));
        },
        onError: (err, msg) => {
          setError(`Error: ${msg}`);
        },
      };
      engine.registerEventHandler(handler);

      if (isVideoCall) {
        engine.enableVideo();
        engine.startPreview();
      } else {
        engine.enableAudio();
      }

      engine.joinChannel(
        token?.trim() || '',
        channelId.trim(),
        0,
        { clientRoleType: ClientRoleType.ClientRoleBroadcaster }
      );
    } catch (e) {
      setError(e?.message || 'Failed to join channel');
    }
  };

  const leaveChannel = (isVideoCall) => {
    const engine = engineRef.current;
    if (engine) {
      engine.leaveChannel();
      engine.unregisterEventHandler({});
      if (isVideoCall) {
        engine.stopPreview();
      }
      engine.release();
      engineRef.current = null;
    }
    setJoined(false);
    setRemoteUids([]);
  };

  const toggleMute = () => {
    const engine = engineRef.current;
    if (engine) {
      engine.muteLocalAudioStream(!isMuted);
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    const engine = engineRef.current;
    if (engine) {
      engine.muteLocalVideoStream(!isVideoOff);
      setIsVideoOff(!isVideoOff);
    }
  };

  const switchCamera = () => {
    const engine = engineRef.current;
    if (engine) {
      engine.switchCamera();
    }
  };

  useEffect(() => {
    return () => {
      if (engineRef.current) {
        engineRef.current.leaveChannel();
        engineRef.current.release();
      }
    };
  }, []);

  return {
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
  };
}
