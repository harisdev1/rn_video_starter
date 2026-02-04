import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { RtcSurfaceView } from 'react-native-agora';
import { VideoSourceType, VideoViewSetupMode } from 'react-native-agora';
import { callStyles } from '../styles/callStyles';

/**
 * In-call UI – local/remote video + controls (mute, video, switch, leave)
 * Sirf UI, Agora logic useAgora se aata hai
 */
export function CallView({
  isVideoCall,
  channelId,
  remoteUids,
  isMuted,
  isVideoOff,
  onSwitchCamera,
  onToggleVideo,
  onToggleMute,
  onLeave,
}) {
  return (
    <View style={callStyles.callContainer}>
      <StatusBar style="light" />
      <View style={callStyles.videoContainer}>
        {isVideoCall && (
          <>
            <View style={remoteUids.length > 0 ? callStyles.localOverlay : callStyles.localFull}>
              <RtcSurfaceView
                style={StyleSheet.absoluteFill}
                canvas={{
                  uid: 0,
                  sourceType: VideoSourceType.VideoSourceCameraPrimary,
                  setupMode: VideoViewSetupMode.VideoViewSetupReplace,
                }}
              />
              <Text style={callStyles.uidLabel}>You</Text>
            </View>
            {remoteUids.map((uid) => (
              <View
                key={uid}
                style={remoteUids.length === 1 ? callStyles.remoteFull : callStyles.remoteTile}
              >
                <RtcSurfaceView
                  style={StyleSheet.absoluteFill}
                  canvas={{
                    uid,
                    sourceType: VideoSourceType.VideoSourceRemote,
                    setupMode: VideoViewSetupMode.VideoViewSetupReplace,
                  }}
                />
                <Text style={callStyles.uidLabel}>User {uid}</Text>
              </View>
            ))}
          </>
        )}
        {!isVideoCall && (
          <View style={callStyles.audioOnly}>
            <Text style={callStyles.audioTitle}>Audio call</Text>
            <Text style={callStyles.audioChannel}>{channelId}</Text>
            {remoteUids.map((uid) => (
              <Text key={uid} style={callStyles.remoteUidText}>
                Remote user: {uid}
              </Text>
            ))}
          </View>
        )}
      </View>
      <View style={callStyles.controls}>
        {isVideoCall && (
          <TouchableOpacity style={callStyles.controlBtn} onPress={onSwitchCamera}>
            <Text style={callStyles.controlBtnText}>Switch camera</Text>
          </TouchableOpacity>
        )}
        {isVideoCall && (
          <TouchableOpacity
            style={[callStyles.controlBtn, isVideoOff && callStyles.controlBtnOff]}
            onPress={onToggleVideo}
          >
            <Text style={callStyles.controlBtnText}>{isVideoOff ? 'Video On' : 'Video Off'}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[callStyles.controlBtn, isMuted && callStyles.controlBtnOff]}
          onPress={onToggleMute}
        >
          <Text style={callStyles.controlBtnText}>{isMuted ? 'Unmute' : 'Mute'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={callStyles.leaveBtn} onPress={onLeave}>
          <Text style={callStyles.leaveBtnText}>Leave</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
