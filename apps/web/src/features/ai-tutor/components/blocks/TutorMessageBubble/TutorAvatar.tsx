import classes from "./TutorMessageBubble.module.css";

/**
 * The tutor's face in the thread: the Englow3 mark in a round frame. Purely
 * decorative - each turn names the tutor in text - so it is painted as a
 * background rather than an image the thread would carry.
 */
export function TutorAvatar({ size = 32 }: { size?: number }) {
  return (
    <span
      className={classes.avatar}
      style={{
        width: size,
        height: size,
        backgroundImage: "url(/englow3-mark.png)",
      }}
      aria-hidden="true"
    />
  );
}
