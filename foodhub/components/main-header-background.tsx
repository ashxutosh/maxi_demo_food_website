import classes from "./main-header-background.module.css";

export default function MainHeaderBackground() {
  return (
    <div className={classes.headerBackground}>
      <div className={classes.gradientBlob} />
      <div className={classes.glowRing} />
      <div className={classes.accentShape} />
    </div>
  );
}
