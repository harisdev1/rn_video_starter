import { StyleSheet } from 'react-native';

/**
 * Saari call-related styles ek jagah (jaise Flutter mein theme/styles)
 */
export const callStyles = StyleSheet.create({
  // ----- Join form -----
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    color: '#111',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  modeBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  modeBtnActive: {
    borderColor: '#0066ff',
    backgroundColor: '#e6f0ff',
  },
  modeBtnText: {
    fontSize: 16,
    color: '#666',
  },
  modeBtnTextActive: {
    color: '#0066ff',
    fontWeight: '600',
  },
  errorText: {
    color: '#c00',
    marginBottom: 12,
    fontSize: 14,
  },
  joinBtn: {
    backgroundColor: '#0066ff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  joinBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },

  // ----- In-call -----
  callContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoContainer: {
    flex: 1,
  },
  localFull: {
    flex: 1,
    position: 'relative',
  },
  localOverlay: {
    position: 'absolute',
    top: 48,
    right: 16,
    width: 120,
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    zIndex: 10,
  },
  remoteFull: {
    ...StyleSheet.absoluteFillObject,
  },
  remoteTile: {
    flex: 1,
    minHeight: 200,
    position: 'relative',
  },
  uidLabel: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    color: '#fff',
    fontSize: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  audioOnly: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  audioTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  audioChannel: {
    color: '#aaa',
    fontSize: 16,
    marginBottom: 24,
  },
  remoteUidText: {
    color: '#fff',
    fontSize: 14,
  },
  controls: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  controlBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: '#333',
  },
  controlBtnOff: {
    backgroundColor: '#c00',
  },
  controlBtnText: {
    color: '#fff',
    fontSize: 14,
  },
  leaveBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    backgroundColor: '#c00',
  },
  leaveBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
