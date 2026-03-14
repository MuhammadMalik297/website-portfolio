import { AnimatePresence, motion } from "framer-motion";

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
        >
          <motion.div
            className="loader-inner"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
          >
            <img src="/assets/mm-mark.svg" alt="MM logo" className="loader-logo" />
            <div className="loader-copy">
              <p className="loader-kicker">Loading portfolio</p>
              <h2>Muhammad Malik</h2>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}