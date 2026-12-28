// import axios from 'axios';
// import { AnimatePresence, motion } from 'framer-motion';
// import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
// import { useState, useEffect } from 'react';
// import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
// import { sanitizeInput, isValidEmail, isValidUsername, validatePassword, detectXSS, safeText } from '../utils/xssProtection';
// import { useMaintenance } from '../hooks/useMaintenance';
// import MaintenanceScreen from '../components/MaintenanceScreen';

// const API = 'https://server-taptiptup.web.id/api/auth';
// const onlyDigits = (v, n) => v.replace(/\D/g, '').slice(0, n);
// const fade = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } };

// // ─── Komponen dasar ────────────────────────────────────────────────────────────
// const Field = ({ label, type = 'text', value, onChange, error, ...props }) => {
//   const [show, setShow] = useState(false);
//   const isPassword = type === 'password';

//   return (
//     <label className="ttxa-field">
//       <small>{label}</small>
//       <span className={`ttxa-input ${error ? 'has-error' : ''}`}>
//         <input
//           {...props}
//           type={isPassword && show ? 'text' : type}
//           value={value}
//           onChange={(e) => onChange(sanitizeInput(e.target.value))}
//         />
//         {isPassword && (
//           <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}>
//             {show ? <EyeOff size={18} /> : <Eye size={18} />}
//           </button>
//         )}
//       </span>
//       {error && <em>{error}</em>}
//     </label>
//   );
// };

// const Button = ({ loading, children, disabled, ...props }) => (
//   <button className="ttxa-btn" disabled={disabled || loading} {...props}>
//     {loading ? <Loader2 size={18} className="ttxa-spin" /> : children}
//   </button>
// );

// const Heading = ({ kicker, title, desc }) => (
//   <div className="ttxa-heading">
//     <small>{kicker}</small>
//     <h2>{title}</h2>
//     <p>{desc}</p>
//   </div>
// );

// const ErrorBox = ({ children }) => (
//   <div className="ttxa-error" role="alert"><AlertCircle size={16} />{children}</div>
// );

// const Back = ({ onClick }) => (
//   <button type="button" className="ttxa-back" onClick={onClick}><ArrowLeft size={16} /> Kembali</button>
// );

// // ─── Modal ─────────────────────────────────────────────────────────────────────
// const Modal = ({ show, onClose, children }) => (
//   <AnimatePresence>
//     {show && (
//       <motion.div className="ttxa-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
//         <motion.div className="ttxa-modal" initial={{ y: 28 }} animate={{ y: 0 }} exit={{ y: 28 }} onClick={(e) => e.stopPropagation()}>
//           {children}
//         </motion.div>
//       </motion.div>
//     )}
//   </AnimatePresence>
// );

// const NotifModal = ({ notification, onClose }) => {
//   const ok = notification.type === 'success';
//   return (
//     <Modal show={notification.show} onClose={onClose}>
//       {ok ? <CheckCircle2 size={36} color="#a5f3fc" /> : <AlertCircle size={36} color="#f87171" />}
//       <h3>{notification.title}</h3>
//       <p>{notification.message}</p>
//       <button className="ttxa-btn" onClick={onClose}>{ok ? 'Lanjutkan' : 'Coba lagi'}</button>
//     </Modal>
//   );
// };

// const SecurityModal = ({ show, onClose }) => (
//   <Modal show={show} onClose={onClose}>
//     <p>Karakter berikut tidak diizinkan di form ini</p>
//     <div className="ttxa-chars">
//       {['<', '>', '&', ';', '='].map((c) => <span key={c}>{c}</span>)}
//     </div>
//     <button className="ttxa-btn" onClick={onClose}>Ya, saya mengerti</button>
//   </Modal>
// );

// // ─── Panel kiri (gaya hero landing) ────────────────────────────────────────────
// const LeftPanel = () => (
//   <aside className="ttxa-left">
//     <img className="ttxa-media" src="/gold.gif" alt="" />
//     <div className="ttxa-shade" />
//     <div className="ttxa-left-content">
//       <Link to="/" className="ttxa-logo">
//         <img src="/jellyfish.png" alt="logo-taptiptup" />
//         <p className='p'>
//           TAPTIPTUP
//         </p>
//         {/* <span>New version</span> */}
//       </Link>
//       <div>
//         <h1 className='uppercase'>TapTipTup</h1>
//         {/* <p>Streamingnya jadi lebih cuan. Potongan hanya 3,5%.</p> */}
//       </div>
//       <div className="ttxa-stats">
//         {[['3,5%', 'Potongan'], ['Rp 1rb', 'Minimal dukungan'], ['Rp 4rb', 'Biaya tarik']].map(([v, l]) => (
//           <div key={l}><strong>{v}</strong><small>{l}</small></div>
//         ))}
//       </div>
//     </div>
//   </aside>
// );

// // ─── Login / Daftar ────────────────────────────────────────────────────────────
// const MainAuthForm = ({ isLogin, setIsLogin, loading, formData, setFormData, handleSubmit, setCurrentPage }) => {
//   const [errors, setErrors] = useState({});

//   useEffect(() => { setErrors({}); }, [isLogin]);

//   const set = (key) => (v) => setFormData((f) => ({ ...f, [key]: v }));

//   const validateForm = () => {
//     const next = {};
//     const { username, email, password } = formData;

//     if (!isLogin) {
//       if (!username) next.username = 'Username wajib diisi';
//       else if (!isValidUsername(username)) next.username = 'Username 3-20 karakter (huruf, angka, _, -)';
//       if (detectXSS(username)) next.username = 'Username tidak valid';
//     }

//     if (!email) next.email = 'Email wajib diisi';
//     else if (!isValidEmail(email)) next.email = 'Format email tidak valid';
//     if (detectXSS(email)) next.email = 'Email tidak valid';

//     if (!password) next.password = 'Password wajib diisi';
//     else if (password.length < 6) next.password = 'Password minimal 6 karakter';
//     if (detectXSS(password)) next.password = 'Password tidak valid';

//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const onSubmit = (e) => {
//     e.preventDefault();
//     if (validateForm()) handleSubmit(e);
//   };

//   const isFormValid = formData.email && formData.password && (isLogin || formData.username);

//   return (
//     <motion.div key="main" {...fade}>
//       <Heading
//         kicker={isLogin ? 'Selamat datang kembali' : 'Gratis untuk streamer'}
//         title={isLogin ? 'Masuk' : 'Daftar'}
//         desc={isLogin ? 'Waktunya mengelola overlay mu.' : 'Daftar, mulai kustom alert mu.'}
//       />

//       <div className="ttxa-tabs">
//         <button type="button" className={isLogin ? 'is-active' : ''} onClick={() => setIsLogin(true)}>Masuk</button>
//         <button type="button" className={!isLogin ? 'is-active' : ''} onClick={() => setIsLogin(false)}>Daftar</button>
//       </div>

//       <form onSubmit={onSubmit} noValidate>
//         {!isLogin && (
//           <div className="ttxa-row">
//             <Field label="Username" placeholder="Username" autoComplete="username"
//               value={formData.username} onChange={set('username')} error={errors.username} />
//             <Field label="PIN keamanan" placeholder="4 digit" inputMode="numeric"
//               value={formData.securityPin || ''} onChange={(v) => set('securityPin')(onlyDigits(v, 4))} />
//           </div>
//         )}
//         <Field label="Email" type="email" placeholder="Alamat email" autoComplete="email"
//           value={formData.email} onChange={set('email')} error={errors.email} />
//         <Field label="Password" type="password" placeholder="Password" autoComplete={isLogin ? 'current-password' : 'new-password'}
//           value={formData.password} onChange={set('password')} error={errors.password} />

//         {isLogin && (
//           <button type="button" className="ttxa-link" onClick={() => setCurrentPage('forgot-password')}>Lupa password?</button>
//         )}

//         <Button type="submit" loading={loading} disabled={!isFormValid}>
//           {isLogin ? 'Masuk dashboard' : 'Daftar sekarang'}
//         </Button>
//       </form>

//       <p className="ttxa-switch">
//         {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
//         <button type="button" className="ttxa-link" onClick={() => setIsLogin(!isLogin)}>
//           {isLogin ? 'Daftar gratis' : 'Masuk sekarang'}
//         </button>
//       </p>
//     </motion.div>
//   );
// };

// // ─── Lupa password (email → PIN keamanan) ──────────────────────────────────────
// const ForgotPasswordPage = ({ setCurrentPage, emailReset, setEmailReset, setTempEmail, setTempToken, notify }) => {
//   const [step, setStep] = useState(1);
//   const [pin, setPin] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const checkEmail = async (e) => {
//     e.preventDefault();
//     setError('');
//     if (!emailReset) return setError('Email wajib diisi');
//     if (!isValidEmail(emailReset)) return setError('Format email tidak valid');
//     if (detectXSS(emailReset)) return setError('Email tidak valid');

//     setLoading(true);
//     try {
//       await axios.post(`${API}/forgot-password`, { email: sanitizeInput(emailReset) });
//       notify('Email Ditemukan', 'Masukkan PIN Keamanan 4 digit Anda', 'success');
//       setStep(2);
//     } catch (err) {
//       notify('Gagal', err.response?.data?.message || 'Email tidak terdaftar', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const verifyPin = async (e) => {
//     e.preventDefault();
//     if (pin.length !== 4) return setError('PIN harus 4 digit');

//     setLoading(true);
//     setError('');
//     try {
//       const res = await axios.post(`${API}/verify-security-pin`, { email: sanitizeInput(emailReset), securityPin: pin });
//       setTempEmail(emailReset);
//       setTempToken(res.data.tempToken);
//       setCurrentPage('reset-password');
//     } catch (err) {
//       setError(err.response?.data?.message || 'PIN salah');
//       setPin('');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div key="forgot" {...fade}>
//       <Back onClick={() => setCurrentPage('main')} />
//       <Heading
//         kicker={`Langkah ${step} dari 2`}
//         title={step === 1 ? 'Lupa password?' : 'PIN keamanan'}
//         desc={step === 1 ? 'Masukkan email yang terdaftar.' : `Masukkan PIN 4 digit untuk akun ${emailReset}`}
//       />
//       {error && <ErrorBox>{error}</ErrorBox>}
//       {step === 1 ? (
//         <form onSubmit={checkEmail} noValidate>
//           <Field label="Email" type="email" placeholder="Email kamu" value={emailReset} onChange={setEmailReset} />
//           <Button type="submit" loading={loading} disabled={!emailReset}>Lanjutkan</Button>
//         </form>
//       ) : (
//         <form onSubmit={verifyPin}>
//           <Field label="PIN" placeholder="4 digit" inputMode="numeric" value={pin} onChange={(v) => setPin(onlyDigits(v, 4))} />
//           <Button type="submit" loading={loading} disabled={pin.length !== 4}>Verifikasi PIN</Button>
//         </form>
//       )}
//     </motion.div>
//   );
// };

// // ─── Verifikasi PIN 6 digit ────────────────────────────────────────────────────
// const VerifyPinPage = ({ notify, navigate, email }) => {
//   const [pin, setPin] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [resendLoading, setResendLoading] = useState(false);
//   const [countdown, setCountdown] = useState(300);

//   useEffect(() => {
//     const timer = setInterval(() => setCountdown((c) => (c > 0 ? c - 1 : 0)), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const time = `${Math.floor(countdown / 60)}:${String(countdown % 60).padStart(2, '0')}`;

//   const verify = async (e) => {
//     e.preventDefault();
//     if (pin.length !== 6) return;
//     setLoading(true);
//     try {
//       const res = await axios.post(`${API}/verify-pin`, { email, pin });
//       notify('Verifikasi Berhasil!', res.data.message, 'success');
//       setTimeout(() => navigate('/auth'), 2000);
//     } catch (err) {
//       notify('Gagal', err.response?.data?.message || 'PIN salah atau kadaluarsa', 'error');
//       setPin('');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resend = async () => {
//     if (countdown > 0) return;
//     setResendLoading(true);
//     try {
//       const res = await axios.post(`${API}/resend-pin`, { email });
//       notify('PIN Baru Dikirim!', res.data.message, 'success');
//       setCountdown(300);
//     } catch (err) {
//       notify('Gagal', err.response?.data?.message, 'error');
//     } finally {
//       setResendLoading(false);
//     }
//   };

//   return (
//     <motion.div key="verify" {...fade}>
//       <Heading kicker="Verifikasi" title="Kode PIN" desc={`Masukkan 6 digit kode yang dikirim ke ${email}`} />
//       <form onSubmit={verify}>
//         <Field label="Kode" placeholder="000000" inputMode="numeric" value={pin} onChange={(v) => setPin(onlyDigits(v, 6))} />
//         <Button type="submit" loading={loading} disabled={pin.length !== 6}>Verifikasi PIN</Button>
//       </form>
//       <button type="button" className="ttxa-link" onClick={resend} disabled={resendLoading || countdown > 0}>
//         {resendLoading ? 'Mengirim...' : countdown > 0 ? `Kirim ulang ${time}` : 'Kirim ulang PIN'}
//       </button>
//     </motion.div>
//   );
// };

// // ─── Reset password ────────────────────────────────────────────────────────────
// const ResetPasswordPage = ({ notify, emailProp, tokenProp, setCurrentPage, setIsLogin }) => {
//   const [searchParams] = useSearchParams();
//   const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [strength, setStrength] = useState({ strength: 0, message: '' });

//   const token = tokenProp || searchParams.get('token');
//   const email = emailProp || searchParams.get('email');

//   const changePassword = (password) => {
//     setFormData((f) => ({ ...f, password }));
//     setStrength(password ? validatePassword(password) : { strength: 0, message: '' });
//   };

//   const reset = async (e) => {
//     e.preventDefault();
//     setError('');
//     if (!formData.password) return setError('Password wajib diisi');
//     if (!validatePassword(formData.password).isValid) return setError('Password minimal 6 karakter');
//     if (detectXSS(formData.password)) return setError('Password tidak valid');
//     if (formData.password !== formData.confirmPassword) return setError('Password konfirmasi tidak cocok');

//     setLoading(true);
//     try {
//       const res = await axios.post(`${API}/reset-password`, {
//         email: sanitizeInput(email),
//         token: sanitizeInput(token),
//         newPassword: formData.password,
//       });
//       notify('Password Berhasil Diubah!', res.data.message, 'success');
//       setCurrentPage('main');
//       setIsLogin(true);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Token tidak valid atau sudah kadaluarsa');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!token || !email) {
//       setCurrentPage('main');
//       setIsLogin(true);
//     }
//   }, [token, email]);

//   if (!token || !email) return null;

//   return (
//     <motion.div key="reset" {...fade}>
//       <Back onClick={() => setCurrentPage('main')} />
//       <Heading kicker="Keamanan akun" title="Reset password" desc={`Buat password baru untuk akun ${email}`} />
//       {error && <ErrorBox>{error}</ErrorBox>}
//       <form onSubmit={reset}>
//         <Field label="Password baru" type="password" placeholder="Minimal 6 karakter" autoComplete="new-password"
//           value={formData.password} onChange={changePassword} />
//         {strength.message && (
//           <p style={{ margin: 0, fontSize: 13, color: strength.strength >= 4 ? '#a5f3fc' : '#facc15' }}>{strength.message}</p>
//         )}
//         <Field label="Konfirmasi password" type="password" placeholder="Ulangi password" autoComplete="new-password"
//           value={formData.confirmPassword} onChange={(v) => setFormData((f) => ({ ...f, confirmPassword: v }))} />
//         <Button type="submit" loading={loading}>Set password baru</Button>
//       </form>
//     </motion.div>
//   );
// };

// // ─── Halaman utama ─────────────────────────────────────────────────────────────
// const Auth = () => {
//   const navigate = useNavigate();
//   const { pathname } = useLocation();
//   const [searchParams] = useSearchParams();
//   const { maintenance } = useMaintenance();

//   const [showSecurityModal, setShowSecurityModal] = useState(false);
//   const [currentPage, setCurrentPage] = useState('main');
//   const [tempEmail, setTempEmail] = useState('');
//   const [tempToken, setTempToken] = useState('');
//   const [isLogin, setIsLogin] = useState(pathname !== '/register');
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({ username: '', email: '', password: '', securityPin: '' });
//   const [emailReset, setEmailReset] = useState('');
//   const [notification, setNotification] = useState({ show: false, title: '', message: '', type: 'success' });

//   const notify = (title, message, type = 'success') => setNotification({ show: true, title, message, type });
//   const closeNotif = () => setNotification((n) => ({ ...n, show: false }));

//   useEffect(() => { setIsLogin(pathname !== '/register'); }, [pathname]);

//   useEffect(() => {
//     if (searchParams.get('token') && searchParams.get('email')) setCurrentPage('reset-password');
//   }, [searchParams]);

//   useEffect(() => {
//     if (isLogin) setFormData((prev) => ({ ...prev, username: '' }));
//     else setFormData({ username: '', email: '', password: '' });
//   }, [isLogin]);

//   useEffect(() => {
//     const block = (e) => {
//       e.preventDefault();
//       setShowSecurityModal(true);
//     };
//     const blockKeyboard = (e) => {
//       // Kombinasi Ctrl dan tombol Windows diizinkan
//       if (e.ctrlKey || e.metaKey) return;
//       const blocked = ['PrintScreen', 'F12', '<', '>', '&', ';', '='];
//       if (blocked.includes(e.key)) block(e);
//     };
//     document.addEventListener('keydown', blockKeyboard);
//     document.addEventListener('dragstart', block);
//     return () => {
//       document.removeEventListener('keydown', blockKeyboard);
//       document.removeEventListener('dragstart', block);
//     };
//   }, []);;

//   if (maintenance?.auth) return <MaintenanceScreen title="Halaman login - maintenance" />;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = {
//       username: sanitizeInput(formData.username),
//       email: sanitizeInput(formData.email),
//       password: formData.password,
//       securityPin: formData.securityPin || '',
//     };
//     const fail = (message, title = 'Validasi Gagal') => notify(title, message, 'error');

//     if (!isLogin && data.securityPin.length !== 4) return fail('PIN Keamanan harus 4 digit angka');
//     if (!data.email || !data.password || (!isLogin && !data.username)) return fail('Mohon lengkapi semua field');
//     if (detectXSS(data.username) || detectXSS(data.email) || detectXSS(data.password)) return fail('Input mengandung karakter berbahaya', 'Peringatan');
//     if (!isLogin && !isValidUsername(data.username)) return fail('Username harus 3-20 karakter, alphanumeric saja');
//     if (!isValidEmail(data.email)) return fail('Format email tidak valid');

//     setLoading(true);
//     try {
//       const payload = isLogin ? { email: data.email, password: data.password } : data;
//       const res = await axios.post(`${API}/${isLogin ? 'login' : 'register'}`, payload);

//       if (isLogin) {
//         localStorage.setItem('token', res.data.token);
//         localStorage.setItem('loginModalShownDate', new Date().toISOString().slice(0, 10));
//         if (res.data.user) {
//           const { id, username, email } = res.data.user;
//           localStorage.setItem('user', JSON.stringify(safeText(JSON.stringify({ id, username, email }))));
//         }
//         notify('Login Berhasil!', 'Selamat datang kembali di dashboard!');
//         setTimeout(() => navigate('/dashboard'), 2000);
//       } else {
//         setTempEmail(data.email);
//         notify('Registrasi Berhasil', 'Selamat datang streamer');
//         setTimeout(() => {
//           closeNotif();
//           setIsLogin(true);
//           setFormData({ username: '', email: '', password: '' });
//         }, 2500);
//       }
//     } catch (err) {
//       notify('Gagal', err.response?.data?.message || 'Koneksi terputus atau server error', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const renderPage = () => {
//     switch (currentPage) {
//       case 'reset-password':
//         return <ResetPasswordPage key="reset" notify={notify} emailProp={tempEmail} tokenProp={tempToken}
//           setCurrentPage={setCurrentPage} setIsLogin={setIsLogin} />;
//       case 'verify-pin':
//         return <VerifyPinPage key="verify" notify={notify} navigate={navigate} email={tempEmail} />;
//       case 'forgot-password':
//         return <ForgotPasswordPage key="forgot" setCurrentPage={setCurrentPage} emailReset={emailReset}
//           setEmailReset={setEmailReset} setTempEmail={setTempEmail} setTempToken={setTempToken} notify={notify} />;
//       default:
//         return <MainAuthForm key="main" isLogin={isLogin} setIsLogin={setIsLogin} loading={loading}
//           formData={formData} setFormData={setFormData} handleSubmit={handleSubmit} setCurrentPage={setCurrentPage} />;
//     }
//   };

//   return (
//     <div className="ttxa">
//       <style>{CSS}</style>
//       <SecurityModal show={showSecurityModal} onClose={() => setShowSecurityModal(false)} />
//       <NotifModal notification={notification} onClose={closeNotif} />
//       <LeftPanel />
//       <main className="ttxa-right">
//         <div className="ttxa-box">
//           <AnimatePresence mode="wait">{renderPage()}</AnimatePresence>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Auth;

// const CSS = `
// @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&display=swap');
// .ttxa{min-height:100vh;display:grid;grid-template-columns:5fr 7fr;background:#000;color:#fff;-webkit-font-smoothing:antialiased}
// .ttxa,.ttxa *{font-family:'Space Grotesk',sans-serif;box-sizing:border-box;user-select:none;-webkit-user-select:none}
// .ttxa input{user-select:text;-webkit-user-select:text}
// .ttxa button{cursor:pointer}
// .ttxa button:disabled{cursor:not-allowed}
// .ttxa small{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}

// .ttxa-left{position:relative;overflow:hidden;border-right:1px solid #27272a}
// .ttxa-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35}
// .ttxa-shade{position:absolute;inset:0;background:linear-gradient(#0009,#0007 55%,#000)}
// .ttxa-left-content{position:relative;height:100%;display:flex;flex-direction:column;justify-content:space-between;gap:32px;padding:32px 3vw}
// .ttxa-left-content > div:nth-child(2){margin-top:auto}
// .ttxa .ttxa-logo{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.18em;font-size:13px;color:#fff;text-decoration:none}
// .ttxa-logo img{width:40px;height:40px;object-fit:contain}
// .ttxa-logo span{letter-spacing:0;font-size:10px;padding:1px 5px;border-radius:0;height:max-content;display:flex;align-items:center;background:#a5f3fc;color:#000}
// .ttxa h1{font-size:clamp(44px,6vw,40px);font-weight:500;letter-spacing:-.05em;line-height:1;margin:0}
// .ttxa-logo .p{font-size: 24px;position:relative;top:-6px;}
// .ttxa-left p{font-size:clamp(15px,1.4vw,19px);color:#d4d4d8;margin:16px 0 0;max-width:30ch}
// .ttxa-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;border-top:1px solid #ffffff26;padding-top:24px}
// .ttxa-stats strong{display:block;font-size:clamp(22px,2.4vw,38px);font-weight:300;letter-spacing:-.04em;margin-bottom:6px}

// .ttxa-right{display:flex;align-items:center;justify-content:center;padding:48px 24px}
// .ttxa-box{width:100%;max-width:94%}
// .ttxa-heading{margin-bottom:32px}
// .ttxa-heading small{color:#a5f3fc}
// .ttxa h2{font-size:clamp(40px,5vw,64px);font-weight:500;letter-spacing:-.035em;line-height:1.05;margin:14px 0}
// .ttxa-heading p{color:#a1a1aa;line-height:1.7;margin:0;overflow-wrap:anywhere}

// .ttxa-tabs{display:grid;grid-template-columns:1fr 1fr;gap:2px;padding:0px;background:#ffffff0a;border-radius:0px;margin-bottom:24px}
// .ttxa-tabs button{padding:15px 10px;border:0;border-radius:0px;background:transparent;color:#a1a1aa;font-size:13px;transition:.2s}
// .ttxa-tabs button.is-active{background:#fff;color:#000;border-radius:0px;}

// .ttxa form{display:flex;flex-direction:column;gap:18px}
// .ttxa-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
// .ttxa-field{display:flex;flex-direction:column;gap:8px;min-width:0}
// .ttxa-input{display:flex;align-items:center;border:1px solid #3f3f46;background:#09090b;transition:border-color .2s}
// .ttxa-input:focus-within{border-color:#a5f3fc}
// .ttxa-input.has-error{border-color:#f87171}
// .ttxa-input input{flex:1;min-width:0;width:100%;border:0;outline:0;background:transparent;color:#fff;font-size:15px;padding:15px 14px}
// .ttxa-input input::placeholder{color:#52525b}
// .ttxa-input input:-webkit-autofill{-webkit-box-shadow:0 0 0 100px #09090b inset;-webkit-text-fill-color:#fff}
// .ttxa-input button{border:0;background:transparent;color:#a1a1aa;padding:0 14px;display:flex}
// .ttxa-field em{font-style:normal;font-size:12px;color:#f87171}

// .ttxa .ttxa-btn{width:100%;display:flex;justify-content:center;align-items:center;min-height:50px;padding:14px 30px;border:1px solid #fff;background:#fff;color:#000;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;transition:.25s}
// .ttxa .ttxa-btn:hover:not(:disabled){background:transparent;color:#fff}
// .ttxa .ttxa-btn:disabled{background:transparent;border-color:#3f3f46;color:#71717a}
// .ttxa-link{align-self:flex-start;border:0;background:none;padding:0;color:#a5f3fc;font-size:13px}
// .ttxa-link:hover:not(:disabled){text-decoration:underline}
// .ttxa-link:disabled{color:#71717a}
// .ttxa-box > div > .ttxa-link{margin-top:20px}
// .ttxa-switch{display:flex;gap:8px;flex-wrap:wrap;margin:28px 0 0;padding-top:20px;border-top:1px solid #27272a;font-size:13px;color:#a1a1aa}
// .ttxa-back{display:flex;align-items:center;gap:6px;border:0;background:none;padding:0;margin-bottom:28px;color:#a1a1aa;font-size:13px}
// .ttxa-back:hover{color:#fff}
// .ttxa-error{display:flex;align-items:center;gap:8px;border:1px solid #7f1d1d;background:#450a0a66;color:#fca5a5;padding:12px 14px;margin-bottom:18px;font-size:13px}
// .ttxa-spin{animation:ttxa-spin 1s linear infinite}
// @keyframes ttxa-spin{to{transform:rotate(360deg)}}

// .ttxa-overlay{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;background:#000c;backdrop-filter:blur(10px)}
// .ttxa-modal{width:100%;max-width:max-content;background:#09090b;border:1px solid #3f3f46;padding:36px 38px;text-align:center}
// .ttxa-modal > svg{display:block;margin:0 auto}
// .ttxa-modal h3{font-size:24px;font-weight:500;margin:16px 0 8px}
// .ttxa-modal p{font-size:14px;color:#a1a1aa;line-height:1.7;margin:0 0 24px}
// .ttxa-chars{display:flex;justify-content:center;gap:8px;margin-bottom:24px}
// .ttxa-chars span{width:40px;height:40px;display:grid;place-items:center;border:1px solid #3f3f46;color:#f87171}

// @media(max-width:900px){
//   .ttxa{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;min-height:100dvh}
//   .ttxa-left{border-right:0;border-bottom:1px solid #27272a}
//   .ttxa-left-content > div:nth-child(2),.ttxa-stats{display:none}
//   .ttxa-left-content{padding:16px}
//   .ttxa-right{min-width:0;align-items:flex-start;padding:32px 16px}
//   .ttxa-box{max-width:none}
//   .ttxa h2{font-size:clamp(32px,10vw,48px)}
//   .ttxa-heading{margin-bottom:24px}
//   .ttxa-input input{font-size:16px}
// }
// @media(max-width:480px){
//   .ttxa-row{grid-template-columns:minmax(0,1fr)}
//   .ttxa-modal{padding:28px 20px}
// }`;




import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { sanitizeInput, isValidEmail, isValidUsername, validatePassword, detectXSS, safeText } from '../utils/xssProtection';
import { useMaintenance } from '../hooks/useMaintenance';
import MaintenanceScreen from '../components/MaintenanceScreen';
import GoogleButton, { GOOGLE_STATE_KEY } from '../components/GoogleButton';

const API = 'https://server-taptiptup.web.id/api/auth';
const onlyDigits = (v, n) => v.replace(/\D/g, '').slice(0, n);
const fade = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } };

// ─── Komponen dasar ────────────────────────────────────────────────────────────
const Field = ({ label, type = 'text', value, onChange, error, ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';

  return (
    <label className="ttxa-field">
      <small>{label}</small>
      <span className={`ttxa-input ${error ? 'has-error' : ''}`}>
        <input
          {...props}
          type={isPassword && show ? 'text' : type}
          value={value}
          onChange={(e) => onChange(sanitizeInput(e.target.value))}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}>
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </span>
      {error && <em>{error}</em>}
    </label>
  );
};

const Button = ({ loading, children, disabled, ...props }) => (
  <button className="ttxa-btn" disabled={disabled || loading} {...props}>
    {loading ? <Loader2 size={18} className="ttxa-spin" /> : children}
  </button>
);

const Heading = ({ kicker, title, desc }) => (
  <div className="ttxa-heading">
    <small>{kicker}</small>
    <h2>{title}</h2>
    <p>{desc}</p>
  </div>
);

const ErrorBox = ({ children }) => (
  <div className="ttxa-error" role="alert"><AlertCircle size={16} />{children}</div>
);

const Back = ({ onClick }) => (
  <button type="button" className="ttxa-back" onClick={onClick}><ArrowLeft size={16} /> Kembali</button>
);

// ─── Modal ─────────────────────────────────────────────────────────────────────
const Modal = ({ show, onClose, children }) => (
  <AnimatePresence>
    {show && (
      <motion.div className="ttxa-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div className="ttxa-modal" initial={{ y: 28 }} animate={{ y: 0 }} exit={{ y: 28 }} onClick={(e) => e.stopPropagation()}>
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const NotifModal = ({ notification, onClose }) => {
  const ok = notification.type === 'success';
  return (
    <Modal show={notification.show} onClose={onClose}>
      {ok ? <CheckCircle2 size={36} color="#a5f3fc" /> : <AlertCircle size={36} color="#f87171" />}
      <h3>{notification.title}</h3>
      <p>{notification.message}</p>
      <button className="ttxa-btn" onClick={onClose}>{ok ? 'Lanjutkan' : 'Coba lagi'}</button>
    </Modal>
  );
};

const SecurityModal = ({ show, onClose }) => (
  <Modal show={show} onClose={onClose}>
    <p>Karakter berikut tidak diizinkan di form ini</p>
    <div className="ttxa-chars">
      {['<', '>', '&', ';', '='].map((c) => <span key={c}>{c}</span>)}
    </div>
    <button className="ttxa-btn" onClick={onClose}>Ya, saya mengerti</button>
  </Modal>
);

// ─── Panel kiri (gaya hero landing) ────────────────────────────────────────────
const LeftPanel = () => (
  <aside className="ttxa-left">
    <img className="ttxa-media" src="/img3.png" alt="" />
    {/* <div className="ttxa-shade" /> */}
    <div className="ttxa-left-content">
      <Link to="/" className="ttxa-logo">
        <img src="/jellyfish.png" alt="logo-taptiptup" />
        <p className='p'>
          TAPTIPTUP
        </p>
        {/* <span>New version</span> */}
      </Link>
      <div>
        <h1 className='uppercase'>TapTipTup</h1>
        {/* <p>Streamingnya jadi lebih cuan. Potongan hanya 3,5%.</p> */}
      </div>
      <div className="ttxa-stats">
        {[['3,5%', 'Potongan'], ['Rp 1rb', 'Minimal dukungan'], ['Rp 4rb', 'Biaya tarik']].map(([v, l]) => (
          <div key={l}><strong>{v}</strong><small>{l}</small></div>
        ))}
      </div>
    </div>
  </aside>
);

// ─── Login / Daftar ────────────────────────────────────────────────────────────
const MainAuthForm = ({ isLogin, setIsLogin, loading, formData, setFormData, handleSubmit, setCurrentPage, onGoogleError }) => {
  const [errors, setErrors] = useState({});

  useEffect(() => { setErrors({}); }, [isLogin]);

  const set = (key) => (v) => setFormData((f) => ({ ...f, [key]: v }));

  const validateForm = () => {
    const next = {};
    const { username, email, password } = formData;

    if (!isLogin) {
      if (!username) next.username = 'Username wajib diisi';
      else if (!isValidUsername(username)) next.username = 'Username 3-20 karakter (huruf, angka, _, -)';
      if (detectXSS(username)) next.username = 'Username tidak valid';
    }

    if (!email) next.email = 'Email wajib diisi';
    else if (!isValidEmail(email)) next.email = 'Format email tidak valid';
    if (detectXSS(email)) next.email = 'Email tidak valid';

    if (!password) next.password = 'Password wajib diisi';
    else if (password.length < 6) next.password = 'Password minimal 6 karakter';
    if (detectXSS(password)) next.password = 'Password tidak valid';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) handleSubmit(e);
  };

  const isFormValid = formData.email && formData.password && (isLogin || formData.username);

  return (
    <motion.div key="main" {...fade}>
      <Heading
        kicker={isLogin ? 'Selamat datang kembali' : 'Gratis untuk streamer'}
        title={isLogin ? 'Masuk' : 'Daftar'}
        desc={isLogin ? 'Waktunya mengelola overlay mu.' : 'Daftar, mulai kustom alert mu.'}
      />

      <div className="ttxa-tabs">
        <button type="button" className={isLogin ? 'is-active' : ''} onClick={() => setIsLogin(true)}>Masuk</button>
        <button type="button" className={!isLogin ? 'is-active' : ''} onClick={() => setIsLogin(false)}>Daftar</button>
      </div>

      <form onSubmit={onSubmit} noValidate>
        {!isLogin && (
          <div className="ttxa-row">
            <Field label="Username" placeholder="Username" autoComplete="username"
              value={formData.username} onChange={set('username')} error={errors.username} />
            <Field label="PIN keamanan" placeholder="4 digit" inputMode="numeric"
              value={formData.securityPin || ''} onChange={(v) => set('securityPin')(onlyDigits(v, 4))} />
          </div>
        )}
        <Field label="Email" type="email" placeholder="Alamat email" autoComplete="email"
          value={formData.email} onChange={set('email')} error={errors.email} />
        <Field label="Password" type="password" placeholder="Password" autoComplete={isLogin ? 'current-password' : 'new-password'}
          value={formData.password} onChange={set('password')} error={errors.password} />

        {isLogin && (
          <button type="button" className="ttxa-link" onClick={() => setCurrentPage('forgot-password')}>Lupa password?</button>
        )}

        <Button type="submit" loading={loading} disabled={!isFormValid}>
          {isLogin ? 'Masuk dashboard' : 'Daftar sekarang'}
        </Button>
      </form>

      <div className="ttxa-divider">atau</div>
      <GoogleButton onError={onGoogleError} />

      <p className="ttxa-switch">
        {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
        <button type="button" className="ttxa-link" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Daftar gratis' : 'Masuk sekarang'}
        </button>
      </p>
    </motion.div>
  );
};

// ─── Lanjutan login Google (lengkapi profil / hubungkan akun) ──────────────────
const GoogleStepPage = ({ info, loading, onSubmit, onBack }) => {
  const isNew = info.type === 'profile';
  const [username, setUsername] = useState(info.suggestedUsername || '');
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');

  const valid = isNew ? isValidUsername(username) && pin.length === 4 : password.length > 0;

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSubmit(info.credential, isNew ? { username, securityPin: pin } : { password });
  };

  return (
    <motion.div key="google" {...fade}>
      <Back onClick={onBack} />
      <Heading
        kicker="Masuk dengan Google"
        title={isNew ? 'Satu langkah lagi' : 'Hubungkan akun'}
        desc={isNew
          ? `Buat username dan PIN keamanan untuk ${info.email}`
          : `${info.email} sudah terdaftar. Masukkan password akunmu sekali untuk menghubungkannya.`}
      />
      <form onSubmit={submit} noValidate>
        {isNew ? (
          <div className="ttxa-row">
            <Field label="Username" placeholder="3-20 karakter" autoComplete="username" value={username} onChange={setUsername} />
            <Field label="PIN keamanan" placeholder="4 digit" inputMode="numeric" value={pin} onChange={(v) => setPin(onlyDigits(v, 4))} />
          </div>
        ) : (
          <Field label="Password" type="password" placeholder="Password" autoComplete="current-password" value={password} onChange={setPassword} />
        )}
        <Button type="submit" loading={loading} disabled={!valid}>{isNew ? 'Buat akun' : 'Hubungkan & masuk'}</Button>
      </form>
    </motion.div>
  );
};

// ─── Lupa password (email → PIN keamanan) ──────────────────────────────────────
const ForgotPasswordPage = ({ setCurrentPage, emailReset, setEmailReset, setTempEmail, setTempToken, notify }) => {
  const [step, setStep] = useState(1);
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const checkEmail = async (e) => {
    e.preventDefault();
    setError('');
    if (!emailReset) return setError('Email wajib diisi');
    if (!isValidEmail(emailReset)) return setError('Format email tidak valid');
    if (detectXSS(emailReset)) return setError('Email tidak valid');

    setLoading(true);
    try {
      await axios.post(`${API}/forgot-password`, { email: sanitizeInput(emailReset) });
      notify('Email Ditemukan', 'Masukkan PIN Keamanan 4 digit Anda', 'success');
      setStep(2);
    } catch (err) {
      notify('Gagal', err.response?.data?.message || 'Email tidak terdaftar', 'error');
    } finally {
      setLoading(false);
    }
  };

  const verifyPin = async (e) => {
    e.preventDefault();
    if (pin.length !== 4) return setError('PIN harus 4 digit');

    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API}/verify-security-pin`, { email: sanitizeInput(emailReset), securityPin: pin });
      setTempEmail(emailReset);
      setTempToken(res.data.tempToken);
      setCurrentPage('reset-password');
    } catch (err) {
      setError(err.response?.data?.message || 'PIN salah');
      setPin('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div key="forgot" {...fade}>
      <Back onClick={() => setCurrentPage('main')} />
      <Heading
        kicker={`Langkah ${step} dari 2`}
        title={step === 1 ? 'Lupa password?' : 'PIN keamanan'}
        desc={step === 1 ? 'Masukkan email yang terdaftar.' : `Masukkan PIN 4 digit untuk akun ${emailReset}`}
      />
      {error && <ErrorBox>{error}</ErrorBox>}
      {step === 1 ? (
        <form onSubmit={checkEmail} noValidate>
          <Field label="Email" type="email" placeholder="Email kamu" value={emailReset} onChange={setEmailReset} />
          <Button type="submit" loading={loading} disabled={!emailReset}>Lanjutkan</Button>
        </form>
      ) : (
        <form onSubmit={verifyPin}>
          <Field label="PIN" placeholder="4 digit" inputMode="numeric" value={pin} onChange={(v) => setPin(onlyDigits(v, 4))} />
          <Button type="submit" loading={loading} disabled={pin.length !== 4}>Verifikasi PIN</Button>
        </form>
      )}
    </motion.div>
  );
};

// ─── Verifikasi PIN 6 digit ────────────────────────────────────────────────────
const VerifyPinPage = ({ notify, navigate, email }) => {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(300);

  useEffect(() => {
    const timer = setInterval(() => setCountdown((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  const time = `${Math.floor(countdown / 60)}:${String(countdown % 60).padStart(2, '0')}`;

  const verify = async (e) => {
    e.preventDefault();
    if (pin.length !== 6) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API}/verify-pin`, { email, pin });
      notify('Verifikasi Berhasil!', res.data.message, 'success');
      setTimeout(() => navigate('/auth'), 2000);
    } catch (err) {
      notify('Gagal', err.response?.data?.message || 'PIN salah atau kadaluarsa', 'error');
      setPin('');
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (countdown > 0) return;
    setResendLoading(true);
    try {
      const res = await axios.post(`${API}/resend-pin`, { email });
      notify('PIN Baru Dikirim!', res.data.message, 'success');
      setCountdown(300);
    } catch (err) {
      notify('Gagal', err.response?.data?.message, 'error');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <motion.div key="verify" {...fade}>
      <Heading kicker="Verifikasi" title="Kode PIN" desc={`Masukkan 6 digit kode yang dikirim ke ${email}`} />
      <form onSubmit={verify}>
        <Field label="Kode" placeholder="000000" inputMode="numeric" value={pin} onChange={(v) => setPin(onlyDigits(v, 6))} />
        <Button type="submit" loading={loading} disabled={pin.length !== 6}>Verifikasi PIN</Button>
      </form>
      <button type="button" className="ttxa-link" onClick={resend} disabled={resendLoading || countdown > 0}>
        {resendLoading ? 'Mengirim...' : countdown > 0 ? `Kirim ulang ${time}` : 'Kirim ulang PIN'}
      </button>
    </motion.div>
  );
};

// ─── Reset password ────────────────────────────────────────────────────────────
const ResetPasswordPage = ({ notify, emailProp, tokenProp, setCurrentPage, setIsLogin }) => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [strength, setStrength] = useState({ strength: 0, message: '' });

  const token = tokenProp || searchParams.get('token');
  const email = emailProp || searchParams.get('email');

  const changePassword = (password) => {
    setFormData((f) => ({ ...f, password }));
    setStrength(password ? validatePassword(password) : { strength: 0, message: '' });
  };

  const reset = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.password) return setError('Password wajib diisi');
    if (!validatePassword(formData.password).isValid) return setError('Password minimal 6 karakter');
    if (detectXSS(formData.password)) return setError('Password tidak valid');
    if (formData.password !== formData.confirmPassword) return setError('Password konfirmasi tidak cocok');

    setLoading(true);
    try {
      const res = await axios.post(`${API}/reset-password`, {
        email: sanitizeInput(email),
        token: sanitizeInput(token),
        newPassword: formData.password,
      });
      notify('Password Berhasil Diubah!', res.data.message, 'success');
      setCurrentPage('main');
      setIsLogin(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Token tidak valid atau sudah kadaluarsa');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || !email) {
      setCurrentPage('main');
      setIsLogin(true);
    }
  }, [token, email]);

  if (!token || !email) return null;

  return (
    <motion.div key="reset" {...fade}>
      <Back onClick={() => setCurrentPage('main')} />
      <Heading kicker="Keamanan akun" title="Reset password" desc={`Buat password baru untuk akun ${email}`} />
      {error && <ErrorBox>{error}</ErrorBox>}
      <form onSubmit={reset}>
        <Field label="Password baru" type="password" placeholder="Minimal 6 karakter" autoComplete="new-password"
          value={formData.password} onChange={changePassword} />
        {strength.message && (
          <p style={{ margin: 0, fontSize: 13, color: strength.strength >= 4 ? '#a5f3fc' : '#facc15' }}>{strength.message}</p>
        )}
        <Field label="Konfirmasi password" type="password" placeholder="Ulangi password" autoComplete="new-password"
          value={formData.confirmPassword} onChange={(v) => setFormData((f) => ({ ...f, confirmPassword: v }))} />
        <Button type="submit" loading={loading}>Set password baru</Button>
      </form>
    </motion.div>
  );
};

// ─── Halaman utama ─────────────────────────────────────────────────────────────
const Auth = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const { maintenance } = useMaintenance();

  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [currentPage, setCurrentPage] = useState('main');
  const [tempEmail, setTempEmail] = useState('');
  const [tempToken, setTempToken] = useState('');
  const [isLogin, setIsLogin] = useState(pathname !== '/register');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', password: '', securityPin: '' });
  const [emailReset, setEmailReset] = useState('');
  const [googleInfo, setGoogleInfo] = useState(null);
  const [notification, setNotification] = useState({ show: false, title: '', message: '', type: 'success' });

  const notify = (title, message, type = 'success') => setNotification({ show: true, title, message, type });
  const closeNotif = () => setNotification((n) => ({ ...n, show: false }));

  useEffect(() => { setIsLogin(pathname !== '/register'); }, [pathname]);

  useEffect(() => {
    if (searchParams.get('token') && searchParams.get('email')) setCurrentPage('reset-password');
  }, [searchParams]);

  useEffect(() => {
    if (isLogin) setFormData((prev) => ({ ...prev, username: '' }));
    else setFormData({ username: '', email: '', password: '' });
  }, [isLogin]);

  useEffect(() => {
    const block = (e) => {
      e.preventDefault();
      setShowSecurityModal(true);
    };
    const blockKeyboard = (e) => {
      // Kombinasi Ctrl dan tombol Windows diizinkan
      if (e.ctrlKey || e.metaKey) return;
      const blocked = ['PrintScreen', 'F12', '<', '>', '&', ';', '='];
      if (blocked.includes(e.key)) block(e);
    };
    document.addEventListener('keydown', blockKeyboard);
    document.addEventListener('dragstart', block);
    return () => {
      document.removeEventListener('keydown', blockKeyboard);
      document.removeEventListener('dragstart', block);
    };
  }, []);;

  const handleGoogle = async (path, body) => {
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/${path}`, body);
      if (data.needProfile || data.needLink) {
        setGoogleInfo({ ...data, type: data.needProfile ? 'profile' : 'link' });
        setCurrentPage('google');
      } else {
        finishLogin(data);
      }
    } catch (err) {
      notify('Gagal', err.response?.data?.message || 'Koneksi terputus atau server error', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Kembali dari Google: /auth/google/callback?code=...&state=...
  const callbackHandled = useRef(false);
  useEffect(() => {
    if (pathname !== '/auth/google/callback' || callbackHandled.current) return;
    callbackHandled.current = true; // code hanya bisa dipakai sekali

    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const savedState = sessionStorage.getItem(GOOGLE_STATE_KEY);
    sessionStorage.removeItem(GOOGLE_STATE_KEY);
    window.history.replaceState(window.history.state, '', pathname); // buang code dari URL

    if (!code) return; // dibatalkan pengguna atau halaman di-refresh
    if (!state || state !== savedState) {
      notify('Gagal', 'Sesi login Google tidak cocok, silakan ulangi', 'error');
      return;
    }
    handleGoogle('google/callback', { code, redirectUri: `${window.location.origin}${pathname}` });
  }, [pathname, searchParams]);

  if (maintenance?.auth) return <MaintenanceScreen title="Halaman login - maintenance" />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      username: sanitizeInput(formData.username),
      email: sanitizeInput(formData.email),
      password: formData.password,
      securityPin: formData.securityPin || '',
    };
    const fail = (message, title = 'Validasi Gagal') => notify(title, message, 'error');

    if (!isLogin && data.securityPin.length !== 4) return fail('PIN Keamanan harus 4 digit angka');
    if (!data.email || !data.password || (!isLogin && !data.username)) return fail('Mohon lengkapi semua field');
    if (detectXSS(data.username) || detectXSS(data.email) || detectXSS(data.password)) return fail('Input mengandung karakter berbahaya', 'Peringatan');
    if (!isLogin && !isValidUsername(data.username)) return fail('Username harus 3-20 karakter, alphanumeric saja');
    if (!isValidEmail(data.email)) return fail('Format email tidak valid');

    setLoading(true);
    try {
      const payload = isLogin ? { email: data.email, password: data.password } : data;
      const res = await axios.post(`${API}/${isLogin ? 'login' : 'register'}`, payload);

      if (isLogin) {
        finishLogin(res.data);
      } else {
        setTempEmail(data.email);
        notify('Registrasi Berhasil', 'Selamat datang streamer');
        setTimeout(() => {
          closeNotif();
          setIsLogin(true);
          setFormData({ username: '', email: '', password: '' });
        }, 2500);
      }
    } catch (err) {
      notify('Gagal', err.response?.data?.message || 'Koneksi terputus atau server error', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Dipakai login biasa & Google
  function finishLogin(result) {
    localStorage.setItem('token', result.token);
    localStorage.setItem('loginModalShownDate', new Date().toISOString().slice(0, 10));
    if (result.user) {
      const { id, username, email } = result.user;
      localStorage.setItem('user', JSON.stringify(safeText(JSON.stringify({ id, username, email }))));
    }
    notify('Login Berhasil!', 'Selamat datang kembali di dashboard!');
    setTimeout(() => navigate('/dashboard'), 2000);
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'google':
        return <GoogleStepPage key="google" info={googleInfo} loading={loading} onSubmit={(credential, extra) => handleGoogle('google', { credential, ...extra })}
          onBack={() => setCurrentPage('main')} />;
      case 'reset-password':
        return <ResetPasswordPage key="reset" notify={notify} emailProp={tempEmail} tokenProp={tempToken}
          setCurrentPage={setCurrentPage} setIsLogin={setIsLogin} />;
      case 'verify-pin':
        return <VerifyPinPage key="verify" notify={notify} navigate={navigate} email={tempEmail} />;
      case 'forgot-password':
        return <ForgotPasswordPage key="forgot" setCurrentPage={setCurrentPage} emailReset={emailReset}
          setEmailReset={setEmailReset} setTempEmail={setTempEmail} setTempToken={setTempToken} notify={notify} />;
      default:
        return <MainAuthForm key="main" isLogin={isLogin} setIsLogin={setIsLogin} loading={loading}
          formData={formData} setFormData={setFormData} handleSubmit={handleSubmit} setCurrentPage={setCurrentPage}
          onGoogleError={(message) => notify('Gagal', message, 'error')} />;
    }
  };

  return (
    <div className="ttxa">
      <style>{CSS}</style>
      <SecurityModal show={showSecurityModal} onClose={() => setShowSecurityModal(false)} />
      <NotifModal notification={notification} onClose={closeNotif} />
      <LeftPanel />
      <main className="ttxa-right">
        <div className="ttxa-box">
          <AnimatePresence mode="wait">{renderPage()}</AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Auth;

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&display=swap');
.ttxa{min-height:100vh;display:grid;grid-template-columns:5fr 7fr;background:#000;color:#fff;-webkit-font-smoothing:antialiased}
.ttxa,.ttxa *{font-family:'Space Grotesk',sans-serif;box-sizing:border-box;user-select:none;-webkit-user-select:none}
.ttxa input{user-select:text;-webkit-user-select:text}
.ttxa button{cursor:pointer}
.ttxa button:disabled{cursor:not-allowed}
.ttxa small{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}

.ttxa-left{position:relative;overflow:hidden;border-right:1px solid #27272a}
.ttxa-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35}
.ttxa-shade{position:absolute;inset:0;background:linear-gradient(#0009,#0007 55%,#000)}
.ttxa-left-content{position:relative;height:100%;display:flex;flex-direction:column;justify-content:space-between;gap:32px;padding:32px 3vw}
.ttxa-left-content > div:nth-child(2){margin-top:auto}
.ttxa .ttxa-logo{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.18em;font-size:13px;color:#fff;text-decoration:none}
.ttxa-logo img{width:40px;height:40px;object-fit:contain}
.ttxa-logo span{letter-spacing:0;font-size:10px;padding:1px 5px;border-radius:0;height:max-content;display:flex;align-items:center;background:#a5f3fc;color:#000}
.ttxa h1{font-size:clamp(44px,6vw,40px);font-weight:500;letter-spacing:-.05em;line-height:1;margin:0}
.ttxa-logo .p{font-size: 24px;position:relative;top:-6px;}
.ttxa-left p{font-size:clamp(15px,1.4vw,19px);color:#d4d4d8;margin:16px 0 0;max-width:30ch}
.ttxa-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;border-top:1px solid #ffffff26;padding-top:24px}
.ttxa-stats strong{display:block;font-size:clamp(22px,2.4vw,38px);font-weight:300;letter-spacing:-.04em;margin-bottom:6px}

.ttxa-right{display:flex;align-items:center;justify-content:center;padding:48px 24px}
.ttxa-box{width:100%;max-width:94%}
.ttxa-heading{margin-bottom:32px}
.ttxa-heading small{color:#a5f3fc}
.ttxa h2{font-size:clamp(40px,5vw,64px);font-weight:500;letter-spacing:-.035em;line-height:1.05;margin:14px 0}
.ttxa-heading p{color:#a1a1aa;line-height:1.7;margin:0;overflow-wrap:anywhere}

.ttxa-tabs{display:grid;grid-template-columns:1fr 1fr;gap:2px;padding:0px;background:#ffffff0a;border-radius:0px;margin-bottom:24px}
.ttxa-tabs button{padding:15px 10px;border:0;border-radius:0px;background:transparent;color:#a1a1aa;font-size:13px;transition:.2s}
.ttxa-tabs button.is-active{background:#fff;color:#000;border-radius:0px;}

.ttxa form{display:flex;flex-direction:column;gap:18px}
.ttxa-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ttxa-field{display:flex;flex-direction:column;gap:8px;min-width:0}
.ttxa-input{display:flex;align-items:center;border:1px solid #3f3f46;background:#09090b;transition:border-color .2s}
.ttxa-input:focus-within{border-color:#a5f3fc}
.ttxa-input.has-error{border-color:#f87171}
.ttxa-input input{flex:1;min-width:0;width:100%;border:0;outline:0;background:transparent;color:#fff;font-size:15px;padding:15px 14px}
.ttxa-input input::placeholder{color:#52525b}
.ttxa-input input:-webkit-autofill{-webkit-box-shadow:0 0 0 100px #09090b inset;-webkit-text-fill-color:#fff}
.ttxa-input button{border:0;background:transparent;color:#a1a1aa;padding:0 14px;display:flex}
.ttxa-field em{font-style:normal;font-size:12px;color:#f87171}

.ttxa .ttxa-btn{width:100%;display:flex;justify-content:center;align-items:center;min-height:50px;padding:14px 30px;border:1px solid #fff;background:#fff;color:#000;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;transition:.25s}
.ttxa .ttxa-btn:hover:not(:disabled){background:transparent;color:#fff}
.ttxa .ttxa-btn:disabled{background:transparent;border-color:#3f3f46;color:#71717a}
.ttxa-link{align-self:flex-start;border:0;background:none;padding:0;color:#a5f3fc;font-size:13px}
.ttxa-link:hover:not(:disabled){text-decoration:underline}
.ttxa-link:disabled{color:#71717a}
.ttxa-box > div > .ttxa-link{margin-top:20px}
.ttxa-switch{display:flex;gap:8px;flex-wrap:wrap;margin:28px 0 0;padding-top:20px;border-top:1px solid #27272a;font-size:13px;color:#a1a1aa}
.ttxa-back{display:flex;align-items:center;gap:6px;border:0;background:none;padding:0;margin-bottom:28px;color:#a1a1aa;font-size:13px}
.ttxa-back:hover{color:#fff}
.ttxa-error{display:flex;align-items:center;gap:8px;border:1px solid #7f1d1d;background:#450a0a66;color:#fca5a5;padding:12px 14px;margin-bottom:18px;font-size:13px}
.ttxa-divider{display:flex;align-items:center;gap:12px;margin:22px 0;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#71717a}
.ttxa-divider::before,.ttxa-divider::after{content:'';flex:1;height:1px;background:#27272a}
.ttxa-spin{animation:ttxa-spin 1s linear infinite}
@keyframes ttxa-spin{to{transform:rotate(360deg)}}

.ttxa-overlay{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;background:#000c;backdrop-filter:blur(10px)}
.ttxa-modal{width:100%;max-width:max-content;background:#09090b;border:1px solid #3f3f46;padding:36px 38px;text-align:center}
.ttxa-modal > svg{display:block;margin:0 auto}
.ttxa-modal h3{font-size:24px;font-weight:500;margin:16px 0 8px}
.ttxa-modal p{font-size:14px;color:#a1a1aa;line-height:1.7;margin:0 0 24px}
.ttxa-chars{display:flex;justify-content:center;gap:8px;margin-bottom:24px}
.ttxa-chars span{width:40px;height:40px;display:grid;place-items:center;border:1px solid #3f3f46;color:#f87171}

@media(max-width:900px){
  .ttxa{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;min-height:100dvh}
  .ttxa-left{border-right:0;border-bottom:1px solid #27272a}
  .ttxa-left-content > div:nth-child(2),.ttxa-stats{display:none}
  .ttxa-left-content{padding:16px}
  .ttxa-right{min-width:0;align-items:flex-start;padding:32px 16px}
  .ttxa-box{max-width:none}
  .ttxa h2{font-size:clamp(32px,10vw,48px)}
  .ttxa-heading{margin-bottom:24px}
  .ttxa-input input{font-size:16px}
}
@media(max-width:480px){
  .ttxa-row{grid-template-columns:minmax(0,1fr)}
  .ttxa-modal{padding:28px 20px}
}`;