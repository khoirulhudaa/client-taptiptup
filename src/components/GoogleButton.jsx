import { FcGoogle } from 'react-icons/fc';

const CLIENT_ID = "907148081746-8htlmaerbrtcubkou97ablflq24cei82.apps.googleusercontent.com";

export const GOOGLE_STATE_KEY = 'google_oauth_state';

const redirectToGoogle = () => {
  // state acak untuk mencegah CSRF
  const state = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
  sessionStorage.setItem(GOOGLE_STATE_KEY, state);

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: `${window.location.origin}/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    prompt: 'select_account',
    state,
  });
  window.location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
};

export default function GoogleButton({ onError }) {
  const handleClick = () => {
    if (!CLIENT_ID) return onError('Login Google belum aktif: isi VITE_GOOGLE_CLIENT_ID');
    redirectToGoogle();
  };

  return (
    <button type="button" className="ttxa-btn active:scale-[0.99]" onClick={handleClick} style={{ gap: 10 }}>
      <FcGoogle size={18} aria-hidden />
      <span className='relative top-[2px]'>
        Lanjutkan dengan Google
      </span>
    </button>
  );
}