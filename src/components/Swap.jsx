import { useEffect, useRef, useState } from 'react';

// Shows one panel at a time. When stateKey changes, the old panel plays its
// exit animation, unmounts, and the new panel plays its entrance animation.
export default function Swap({ stateKey, children, duration = 170, className = '' }) {
  const [current, setCurrent] = useState({ key: stateKey, node: children });
  const [leaving, setLeaving] = useState(null);
  const currentRef = useRef(current);
  const latestChildren = useRef(children);

  currentRef.current = current;
  latestChildren.current = children;

  // Same key: refresh the content without replaying the entrance animation.
  useEffect(() => {
    if (currentRef.current.key === stateKey && currentRef.current.node !== children) {
      setCurrent({ key: stateKey, node: children });
    }
  }, [children, stateKey]);

  // New key: play the exit on the old panel, then mount the new one.
  useEffect(() => {
    if (stateKey === currentRef.current.key) {
      setLeaving(null);
      return undefined;
    }

    const outgoing = currentRef.current;
    setLeaving(outgoing);
    const timer = setTimeout(() => {
      setCurrent({ key: stateKey, node: latestChildren.current });
      setLeaving(null);
    }, duration);

    return () => clearTimeout(timer);
  }, [stateKey, duration]);

  const showCurrent = !leaving || current.key !== leaving.key;

  return (
    <div className={`swap ${className}`.trim()}>
      {leaving ? (
        <div key={`leave-${leaving.key}`} className="swap-item swap-leave" aria-hidden="true" inert="">
          {leaving.node}
        </div>
      ) : null}
      {showCurrent ? (
        <div key={`enter-${current.key}`} className="swap-item swap-enter">
          {current.node}
        </div>
      ) : null}
    </div>
  );
}
