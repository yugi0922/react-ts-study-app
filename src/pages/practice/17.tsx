import { NextPage } from 'next';

import Button from '@/components/common/parts/Button';
import { useTodoApp } from '@/hooks/useTodoApp';

const Page: NextPage = () => {
  const {
    taskLabel,
    handleChangeTaskLabel,
    handleAddTask,
    tasks,
    handleCompleteTask,
    handleDeleteTask,
  } = useTodoApp();

  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div className="flex justify-center">
        <div>
          {/* 入力フォーム */}
          <div>
            <input
              className="rounded-md border px-3 py-2 outline-none"
              type="text"
              placeholder="タスクを入力"
              value={taskLabel}
              onChange={handleChangeTaskLabel}
            />
            <Button variant="primary" label="追加" className="mt-4" onClick={handleAddTask} />
          </div>

          {/* タスクの表示 */}
          <ul className="mt-4">
            {tasks.map((task, index) => (
              <li
                key={index}
                className={`flex justify-between border-b py-2 ${task.isCompleted ? 'line-through' : ''}`}
              >
                {task.label}
                <div className="flex gap-x-2">
                  <Button
                    label="完了"
                    variant="secondary"
                    onClick={() => handleCompleteTask(index)}
                  />
                  <Button
                    label="削除"
                    variant="error-secondary"
                    onClick={() => handleDeleteTask(index)}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Page;
