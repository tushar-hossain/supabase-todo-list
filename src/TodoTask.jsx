import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabase.client";
import TodoForm from "./TodoForm";

const TodoTask = () => {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  // form submit
  const handelSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const description = form.desc.value;
    const taskInfo = { title, description };

    // supabase client
    const { error } = await supabase.from("tasks").insert(taskInfo).single();
    if (error) {
      console.error("Error submit in todo: ", error.message);
      return;
    }
    form.reset();
  };

  // delete card todo list
  const handelDelete = async (id) => {
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) {
      console.error("Error delete in todo : ", error.message);
      return;
    }
  };

  // delete card todo list
  const handelUpdate = async (id) => {
    console.log(newTitle, newDescription);

    const { error } = await supabase
      .from("tasks")
      .update({ title: newTitle, description: newDescription })
      .eq("id", id);
    if (error) {
      console.error("Error update in todo : ", error.message);
      return;
    }
  };

  // fetch task supabase
  const fetchTasks = async () => {
    const { error, data } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Error fetch in todo: ", error.message);
      return;
    }
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);
  return (
    <div>
      {/* todo form */}
      <TodoForm handelSubmit={handelSubmit} />

      <div className="flex justify-center items-center mt-20">
        <div className="bg-blue-200 space-y-2 p-4 rounded-lg w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {tasks.map((task) => {
              return (
                <div className="w-full p-2 bg-white  rounded-lg" key={task.id}>
                  <div>
                    <h1 className="font-bold mb-2"> {task.title} </h1>
                    <p>{task.description} </p>
                  </div>
                  <div className="flex gap-2 justify-center items-center mt-3">
                    <button
                      onClick={() => handelUpdate(task.id)}
                      className="bg-blue-600 px-2 py-1 rounded-md text-white cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        handelDelete(task.id);
                      }}
                      className="bg-red-300 px-2 py-1 rounded-md text-white cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                  <input
                    className="w-30 mt-2 border  p-1"
                    type="text"
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Update todo"
                    defaultValue={task.title}
                  />
                  <input
                    className="w-30 mt-2 border  p-1"
                    type="text"
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Update todo"
                    defaultValue={task.description}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoTask;
