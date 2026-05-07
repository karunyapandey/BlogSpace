import { AnimatePresence, motion } from 'framer-motion';

const Toast = ({ message, type }) => {
  if (!message) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.25 }}
        className={`fixed bottom-6 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl border p-4 text-sm shadow-soft backdrop-blur-xl ${type === 'error' ? 'border-rose-500/20 bg-rose-500/10 text-rose-100' : 'border-sky-400/20 bg-sky-500/10 text-sky-100'}`}
      >
        {message}
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
