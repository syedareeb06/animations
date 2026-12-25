import { motion } from 'motion/react';

export function Button({ children, type = 'button', whileTap = { scale: 0.96 }, ...props }) {
  return (
    <motion.button type={type} whileTap={whileTap} {...props}>
      {children}
    </motion.button>
  );
}
