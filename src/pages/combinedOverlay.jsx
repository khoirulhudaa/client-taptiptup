// pages/combinedOverlay.jsx
// Alert + MediaShare + Voice dalam SATU URL
// Route: /overlay/:token/combined
import { AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import AlertCard from '../components/alertCard';
import MediaCard from '../components/mediaCard';
import VoiceCard from '../components/voiceCard';
import { controlMedia } from '../hooks/mediaControl';
import {
  API_URL, getAlertDuration, getMediaDuration, useDonationAudio, useOverlayConfig,
  useOverlayRealtime, useTimedItem, withTime,
} from '../hooks/overlayShared';

const CombinedOverlay = () => {
  const { token } = useParams();
  const { config, configRef, reload } = useOverlayConfig(token);
  const alert = useTimedItem();
  const media = useTimedItem();
  const audio = useDonationAudio(configRef);
  const [voice, setVoice] = useState(null);
  const playerRef = useRef(null);

  // hanya satu kartu aktif: bersihkan semua sebelum menampilkan yang baru
  const clearAll = () => {
    audio.stop();
    alert.clear();
    media.clear();
    setVoice(null);
  };
  const enabled = () => configRef.current?.overlayEnabled !== false;

  useOverlayRealtime({
    token,
    reload,
    pollMs: 4000,
    channels: ['', '-mediashare', '-voice'],
    pending: [{ event: 'new-donation' }, { event: 'new-media-donation' }, { event: 'new-voice-donation' }],
    handlers: {
      'new-donation': (data) => {
        if (!enabled()) return;
        const donation = withTime(data);
        clearAll();
        alert.show(donation, getAlertDuration(configRef.current), audio.playAlert(donation));
      },
      'new-media-donation': (data) => {
        if (!enabled()) return;
        const donation = withTime(data);
        clearAll();
        audio.playSound(data.soundUrl || configRef.current?.soundUrl);
        media.show(donation, getMediaDuration(configRef.current, Number(donation.amount)));
      },
      'new-voice-donation': (data) => {
        if (!enabled()) return;
        clearAll();
        const url = data.voiceUrl;
        setVoice(withTime({
          ...data,
          voiceUrl: url && !url.startsWith('http') ? `${API_URL}${url}` : url,
        }));
      },
      'mediashare-control': (data) => {
        controlMedia(data, { playerRef, audioRef: audio.audioRef, skip: () => { audio.stop(); media.clear(); } });
      },
    },
  });

  if (!config) return null;
  if (config.overlayEnabled === false) {
    return <div style={{ width: '100vw', height: '100vh', background: 'transparent' }} />;
  }

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, background: 'transparent', overflow: 'hidden' }}>
      <audio ref={audio.audioRef} />

      <AnimatePresence>
        {media.item && (
          <MediaCard key={media.item.receivedAt} alert={media.item} config={config} progress={media.progress} playerRef={playerRef} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {voice && (
          <VoiceCard
            key={voice.receivedAt}
            alert={voice}
            config={config}
            onDone={() => setVoice((current) => (current === voice ? null : current))}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {alert.item && (
          <AlertCard key={alert.item.receivedAt} alert={alert.item} config={config} progress={alert.progress} />
        )}
      </AnimatePresence>

      <style>{`* { box-sizing: border-box; } body { margin: 0; background: transparent !important; }`}</style>
    </div>
  );
};

export default CombinedOverlay;