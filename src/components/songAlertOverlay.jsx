import * as Ably from 'ably';
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SongRequestAlert, useSongAlertQueue } from '../components/songRequestAlert';

const SERVER_URL = 'https://server-taptiptup.web.id';
const noop = () => {};

const SongAlertOverlay = () => {
  const { token } = useParams();
  const [config, setConfig] = useState(null);
  const [alert, pushAlert] = useSongAlertQueue(noop);
  const pushRef = useRef(pushAlert);
  pushRef.current = pushAlert;

  useEffect(() => {
    if (!token) return;

    const loadConfig = () =>
      fetch(`${SERVER_URL}/api/overlay/config/${token}?slot=A&t=${Date.now()}`)
        .then((r) => r.json())
        .then(setConfig)
        .catch(() => {});
    loadConfig();

    const ably = new Ably.Realtime({ authUrl: `${SERVER_URL}/api/overlay/ably-token?token=${token}` });
    const channel = ably.channels.get(token);
    const handle = ({ data }) => pushRef.current(data); // non-lagu diabaikan oleh hook

    channel.subscribe('new-song-request', handle);
    channel.subscribe('new-donation', handle);
    channel.subscribe('settings-updated', loadConfig);

    return () => {
      channel.unsubscribe();
      ably.close();
    };
  }, [token]);

  const bg     = config?.songBgColor || config?.primaryColor || '#0A0F1F';
  const fg     = config?.songTextColor || config?.textColor || '#ffffff';
  const accent = config?.highlightColor || config?.songBgColor || config?.primaryColor || '#60a5fa';

  // ukuran dasar alert, lalu diskalakan mengikuti jendela
    const BASE_W = 416;
    const BASE_H = 170;
    const getScale = () => Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H) || 1;
    const [scale, setScale] = useState(getScale);

    useEffect(() => {
    const onResize = () => setScale(getScale());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: 'transparent', fontFamily: "'Inter', sans-serif" }}>
        <style>{`html, body { margin: 0; background: transparent !important; }`}</style>
        <div style={{ width: BASE_W, height: BASE_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <SongRequestAlert locked alert={alert} bg={bg} fg={fg} accent={accent} />
        </div>
    </div>
    );
};

export default SongAlertOverlay;