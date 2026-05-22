import { motion } from 'framer-motion';

export default function Section({
  id,
  children,
  bg,
  maxWidth = 1200,
  padding = '80px 32px',
  style = {},
  containerStyle = {},
  animate = true,
}) {
  const Wrapper = animate ? motion.section : 'section';
  const motionProps = animate ? {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, ease: 'easeOut' },
  } : {};

  return (
    <Wrapper
      id={id}
      {...motionProps}
      style={{
        position: 'relative',
        background: bg,
        ...style,
      }}
    >
      <div style={{
        maxWidth,
        margin: '0 auto',
        padding,
        position: 'relative',
        zIndex: 1,
        ...containerStyle,
      }}>
        {children}
      </div>
    </Wrapper>
  );
}
