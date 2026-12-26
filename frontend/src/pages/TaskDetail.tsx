import { Dialog } from "@tritonse/tse-constellation";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask, type Task } from "src/api/tasks";
import { Button, Page, TaskForm, UserTag } from "src/components";
import styles from "src/pages/TaskDetail.module.css";

export function TaskDetail() {
  const [task, setTask] = useState<Task>();
  const [errorModalMessage, setErrorModalMessage] = useState<string | null>(null);
  const [isEditing, setEditing] = useState<boolean>(false);

  const route = useParams();

  useEffect(() => {
    async function loadTask() {
      if (!route.id) {
        setErrorModalMessage("Task ID is missing from the URL.");
        return;
      }

      const res = await getTask(route.id);
      if (res.success) {
        setTask(res.data);
      } else {
        setErrorModalMessage(res.error);
      }
    }
    void loadTask();
  }, [route.id]);

  const title = `Home | TSE Todos | ${task?.title}`;

  if (isEditing) {
    return (
      <Page>
        <title>Edit task</title>
        <p>
          {" "}
          <Link to="/">Back to home</Link>{" "}
        </p>
        <TaskForm
          mode={"edit"}
          task={task}
          onSubmit={(updatedTask) => {
            setTask(updatedTask);
            setEditing(false);
          }}
        />
      </Page>
    );
  }

  return (
    <Page>
      <title>{title}</title>
      <p>
        {" "}
        <Link to="/">Back to home</Link>{" "}
      </p>
      <div className={styles.taskTitleContainer}>
        <h1 className={styles.taskTitle}>{task?.title}</h1>
        <Button
          className={styles.editButton}
          label={"Edit Task"}
          onClick={() => setEditing(true)}
        />
      </div>
      <p className={styles.taskDescription}>{task?.description}</p>
      <div className={styles.taskDetailsContainer}>
        <div className={styles.detailContainer}>
          <p className={styles.category}>Assignee</p>
          <UserTag user={task?.assignee} className={styles.userTag} />
        </div>
        <div className={styles.detailContainer}>
          <p className={styles.category}>Status</p>
          <p className={styles.status}>{task?.isChecked ? "Done" : "Not done"}</p>
        </div>
        <div className={styles.detailContainer}>
          <p className={styles.category}>Date created</p>
          <p className={styles.date}>
            {task?.dateCreated
              ? new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "short" }).format(
                  new Date(task.dateCreated),
                )
              : "No date"}
          </p>
        </div>
      </div>

      <Dialog
        styleVersion="styled"
        variant="error"
        title="An error occurred"
        // Override the text color so it doesn't show white text on a white background
        content={<p className={styles.errorModalText}>{errorModalMessage}</p>}
        isOpen={errorModalMessage !== null}
        onClose={() => setErrorModalMessage(null)}
      />
    </Page>
  );
}
