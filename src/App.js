import { Button, Spinner } from "reactstrap";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { Input, FormGroup, Label, ListGroup, ListGroupItem } from "reactstrap";
import {
  deleteTask,
  getTasks,
  saveTaskToServer,
  updateTask,
} from "./store/action";
import { MdDeleteForever } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
function App() {
  const { list, loading, deleteLoading } = useSelector((state) => state.tasks);
  console.log(list, "list>>>>>>>>>");
  const [taskInput, setTaskInput] = useState();
  const dispatch = useDispatch();
  const handleAddTask = () => {
    if (taskInput) {
      dispatch(saveTaskToServer(taskInput));
      setTaskInput("");
    }
  };
  useEffect(() => {
    dispatch(getTasks());
  }, []);
  return (
    <>
      <div style={{ padding: "20px" }}>
        <h1>To Do List App</h1>
        <FormGroup>
          <Label for="exampleText">Task</Label>
          <Input
            id="exampleText"
            placeholder="Enter your task"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
        </FormGroup>
        <Button
          color="primary"
          onClick={() => handleAddTask()}
          disabled={loading}
        >
          {" "}
          {loading ? "Loading..." : "Add Task"}
        </Button>
        <ListGroup className="pt-3">
          {list.map((task, index) => (
            <ListGroupItem
              key={index}
              className={`d-flex justify-content-between align-items-center ${
                task?.completed ? "bg-success text-white" : ""
              }`}
            >
              {task.text}
              {task.completed}{" "}
              <div className="d-flex gap-2">
                {deleteLoading === task.id ? (
                  <Spinner size="sm" color="danger" />
                ) : (
                  <MdDeleteForever
                    className="text-danger"
                    onClick={() => dispatch(deleteTask(task.id))}
                  />
                )}
                {!task.completed && (
                  <FaCheckCircle
                    className="text-success"
                    onClick={() => dispatch(updateTask(task.id))}
                  />
                )}
              </div>
            </ListGroupItem>
          ))}
        </ListGroup>
      </div>
    </>
  );
}

export default App;
