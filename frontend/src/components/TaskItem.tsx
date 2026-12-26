import { Dialog } from "@tritonse/tse-constellation";
import { useState } from "react";
import { Link } from "react-router-dom";
import { updateTask } from "src/api/tasks";
import { CheckButton, UserTag } from "src/components";
import styles from "src/components/TaskItem.module.css";

import type { Task } from "src/api/tasks";

export type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task: initialTask }: TaskItemProps) {
  const [task, setTask] = useState<Task>(initialTask);
  const [isLoading, setLoading] = useState<boolean>(false);
  const [errorModalMessage, setErrorModalMessage] = useState<string | null>(null);

  let textContainerStyle = styles.textContainer;
  if (task.isChecked) {
    textContainerStyle += ` ${styles.checked}`;
  }

  const handleToggleCheck = async () => {
    setLoading(true);
    try {
      const updated = await updateTask({
        ...task,
        isChecked: !task.isChecked,
        assignee: task.assignee?._id,
      });

      if (updated.success) {
        setTask(updated.data);
      } else {
        setErrorModalMessage(updated.error);
      }
    } catch {
      setErrorModalMessage("Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.item}>
      <CheckButton
        checked={task.isChecked}
        onPress={() => {
          void handleToggleCheck();
        }}
        disabled={isLoading}
      />
      <div className={textContainerStyle}>
        <span className={styles.title}>
          <Link to={`/task/${task._id}`}>{task.title}</Link>{" "}
        </span>
        {task.description && <span className={styles.description}>{task.description}</span>}
      </div>
      <UserTag user={task.assignee} className={styles.userTag} />
      {errorModalMessage && (
        <Dialog
          styleVersion="styled"
          variant="error"
          title="An error occurred"
          // Override the text color so it doesn't show white text on a white background
          content={<p className={styles.errorModalText}>{errorModalMessage}</p>}
          isOpen={errorModalMessage !== null}
          onClose={() => setErrorModalMessage(null)}
        />
      )}
    </div>
  );
}
