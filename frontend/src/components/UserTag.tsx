import styles from "src/components/UserTag.module.css";

import type { User } from "src/api/users";

export type UserTagProps = {
  user?: User | null;
  className?: string;
} & React.ComponentProps<"div">;

export const UserTag = function UserTag({ user, className }: UserTagProps) {
  const containerClass = className ? `${styles.container} ${className}` : styles.container;

  if (!user) {
    return <div className={containerClass}>Not assigned</div>;
  }

  return (
    <div className={containerClass}>
      <img
        className={styles.profilePicture}
        src={user.profilePictureURL || "/userDefault.svg"}
        alt={user.name}
      />
      <span className={styles.name}>{user.name}</span>
    </div>
  );
};
