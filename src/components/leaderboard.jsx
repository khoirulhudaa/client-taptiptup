import * as Ably from 'ably';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { LeaderboardCard } from './leaderboardCard';
import FitToScreen from './FitToScreen';

const BASE_URL = 'https://server-taptiptup.web.id';

const LeaderboardWidget = () => {
  const { token } = useParams();
  const [searchParams] = useSearchParams();
  const [donors, setDonors] = useState([]);
  const [settings, setSettings] = useState({ leaderboardShowAmount: true, leaderboardLimit: 10 });
  const theme = searchParams.get('theme') || settings.leaderboardTheme || 'default';
  const [animKey, setAnimKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get(`${BASE_URL}/widget/${token}/leaderboard?t=${Date.now()}`, {
        headers: { Accept: 'application/json' },
      });
      setDonors(res.data.donors || []);
      if (res.data.settings) setSettings(res.data.settings);
      setLoaded(true);
    } catch (err) {
      console.error('Failed to fetch leaderboard:', err);
    }
  }, [token]);

  useEffect(() => {
    const id = setInterval(fetchData, 60000);
    return () => clearInterval(id);
  }, [fetchData]);

  useEffect(() => {
    if (!token) return;
    fetchData();

    const ably = new Ably.Realtime({ authUrl: `${BASE_URL}/api/overlay/ably-token?token=${token}` });
    const mainChannel = ably.channels.get(token);
    const mediaChannel = ably.channels.get(`${token}-mediashare`);

    const refresh = () => {
      fetchData();
      setAnimKey((k) => k + 1);
    };

    ['new-donation', 'leaderboard-updated', 'settings-updated'].forEach((e) => mainChannel.subscribe(e, refresh));
    mediaChannel.subscribe('new-media-donation', refresh);

    return () => {
      mainChannel.unsubscribe();
      mediaChannel.unsubscribe();
      ably.close();
    };
  }, [token, fetchData]);

  if (!loaded) return null;

  return (
    <FitToScreen fill baseWidth={420} baseHeight={300}>
      <LeaderboardCard
        key={animKey}
        theme={theme}
        title={settings.leaderboardTitle}
        showAmount={settings.leaderboardShowAmount !== false}
        donors={donors.slice(0, settings.leaderboardLimit || 10)}
      />
    </FitToScreen>
  );
};

export default LeaderboardWidget;