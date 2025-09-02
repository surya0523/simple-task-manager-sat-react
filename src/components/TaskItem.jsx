// components/TaskItem.jsx
// This component displays individual task details and handles "Mark as Done".
// இந்த component ஒவ்வொரு task-ஐ காட்டும் மற்றும் "Mark as Done" button-ஐ handle பண்ணும்.

import React from 'react';

const TaskItem = ({ taskName, isCompleted, onMarkDone }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 m-2 flex justify-between items-center">
      {/* Task Name & Status */}
      <div>
        <h2 className="text-lg font-semibold">{taskName}</h2>
        <p className={`text-sm ${isCompleted ? 'text-green-600' : 'text-red-500'}`}>
          {isCompleted ? '✅ Completed' : '❌ Not Done'}
        </p>
      </div>

      {/* Button to mark task as done */}
      {!isCompleted && (
        <button
          onClick={onMarkDone}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Mark as Done
        </button>
      )}
    </div>
  );
};

export default TaskItem;
