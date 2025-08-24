import React from "react";

const TodoForm = ({ handelSubmit }) => {
  return (
    <div className="flex justify-center items-center">
      <form
        onSubmit={handelSubmit}
        className="bg-blue-200 space-y-2 p-4 rounded-lg w-fit"
      >
        <div>
          <label className="text-xl font-semibold" htmlFor="title">
            Title:{" "}
          </label>
          <input
            className="input w-full border rounded-lg p-3"
            type="text"
            name="title"
            placeholder="Title"
          />
        </div>
        <div>
          <label className="text-xl font-semibold" htmlFor="desc">
            Description:{" "}
          </label>
          <input
            className="input w-full border rounded-lg p-3"
            type="text"
            name="desc"
            placeholder="Description"
          />
        </div>

        <button
          type="submit"
          className="mt-3 bg-blue-400 w-full rounded-lg text-black py-2 cursor-pointer hover:bg-blue-700 hover:text-white"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
