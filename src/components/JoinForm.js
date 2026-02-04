import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { callStyles } from '../styles/callStyles';

/**
 * Join form – App ID, Channel, Token, Video/Audio mode
 * Sirf UI, logic parent se aata hai
 */
export function JoinForm({
  appId,
  setAppId,
  channelId,
  setChannelId,
  token,
  setToken,
  isVideoCall,
  setIsVideoCall,
  error,
  onJoin,
}) {
  return (
    <View style={callStyles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={callStyles.form} keyboardShouldPersistTaps="handled">
        <Text style={callStyles.title}>Agora Call</Text>
        <Text style={callStyles.label}>App ID *</Text>
        <TextInput
          style={callStyles.input}
          value={appId}
          onChangeText={setAppId}
          placeholder="Your Agora App ID"
          placeholderTextColor="#999"
          autoCapitalize="none"
        />
        <Text style={callStyles.label}>Channel name *</Text>
        <TextInput
          style={callStyles.input}
          value={channelId}
          onChangeText={setChannelId}
          placeholder="e.g. test"
          placeholderTextColor="#999"
          autoCapitalize="none"
        />
        <Text style={callStyles.label}>Token (optional)</Text>
        <TextInput
          style={callStyles.input}
          value={token}
          onChangeText={setToken}
          placeholder="Leave empty for testing"
          placeholderTextColor="#999"
          autoCapitalize="none"
        />
        <View style={callStyles.row}>
          <TouchableOpacity
            style={[callStyles.modeBtn, isVideoCall && callStyles.modeBtnActive]}
            onPress={() => setIsVideoCall(true)}
          >
            <Text style={[callStyles.modeBtnText, isVideoCall && callStyles.modeBtnTextActive]}>
              Video
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[callStyles.modeBtn, !isVideoCall && callStyles.modeBtnActive]}
            onPress={() => setIsVideoCall(false)}
          >
            <Text style={[callStyles.modeBtnText, !isVideoCall && callStyles.modeBtnTextActive]}>
              Audio
            </Text>
          </TouchableOpacity>
        </View>
        {error ? <Text style={callStyles.errorText}>{error}</Text> : null}
        <TouchableOpacity style={callStyles.joinBtn} onPress={onJoin}>
          <Text style={callStyles.joinBtnText}>Join channel</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
