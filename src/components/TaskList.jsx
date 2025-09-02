// components/TaskList.jsx
// This class component maintains the list of tasks and updates completion status.
// இந்த class component task list-ஐ maintain பண்ணும் மற்றும் complete status-ஐ update பண்ணும்.

import React, { Component } from 'react';
import TaskItem from './TaskItem';

class TaskList extends Component {
  state = {
    tasks: [
      { id: 1, taskName: 'Complete React Project', isCompleted: false },
      { id: 2, taskName: 'Review Pull Requests', isCompleted: false },
      { id: 3, taskName: 'Update Resume', isCompleted: true },
    ],
  };

  // Callback function to mark a task as done
  handleMarkDone = (id) => {
    const updatedTasks = this.state.tasks.map((task) =>
      task.id === id ? { ...task, isCompleted: true } : task
    );
    this.setState({ tasks: updatedTasks });
  };

  render() {
    return (
      <div className="max-w-xl mx-auto">
        {this.state.tasks.map((task) => (
          <TaskItem
            key={task.id}
            taskName={task.taskName}
            isCompleted={task.isCompleted}
            onMarkDone={() => this.handleMarkDone(task.id)}
          />
        ))}
      </div>
    );
  }
}

export default TaskList;
