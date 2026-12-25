import { useCallback, useState } from 'react';
import SaveToast from '../components/saveToast';

export const useSaveToast = () => {
  const [state, setState] = useState({ open: false, id: 0, title: '', message: '' });

  const showToast = useCallback((title, message) => {
    setState((s) => ({ open: true, id: s.id + 1, title, message }));
  }, []);

  const closeToast = useCallback(() => {
    setState((s) => ({ ...s, open: false }));
  }, []);

  const toastNode = (
    <SaveToast
      key={state.id} // hitung mundur diulang tiap kirim
      open={state.open}
      onClose={closeToast}
      title={state.title}
      message={state.message}
    />
  );

  return [showToast, toastNode];
};