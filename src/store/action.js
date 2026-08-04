import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addTask,
  getAllTasks,
  setDeleteLoading,
  setLoading,
} from "./taskSlice";
import db from "../FirebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
export const saveTaskToServer = createAsyncThunk(
  "tasks/saveTaskToServer",
  async (task, { dispatch }) => {
    try {
      console.log(task, "task>>>>>>>>");
      dispatch(setLoading(true));
      await addDoc(collection(db, "tasks"), {
        task,
        completed: false,
      });
      dispatch(setLoading(false));
    } catch (error) {
      console.log(error.message);
    }
  }
);
//======================GetTasks==================
export const getTasks = createAsyncThunk(
  "tasks/getTasks",
  async (_, { dispatch }) => {
    try {
      onSnapshot(collection(db, "tasks"), (querySnapshot) => {
        const tasks = [];
        querySnapshot.forEach((doc) => {
          tasks.push({
            id: doc.id,
            text: doc.data().task,
            completed: doc.data().completed,
          });
        });
        dispatch(getAllTasks(tasks));
      });
    } catch (error) {
      console.log(error.message);
    }
  }
);
//=====================DeleteTask==================
export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async (id, { dispatch }) => {
    try {
      dispatch(setDeleteLoading(id));
      setTimeout(() => {
        const docRef = doc(db, "tasks", id);
        deleteDoc(docRef);
        dispatch(setDeleteLoading(""));
      }, 2000);
    } catch (error) {
      console.log(error.message);
    }
  }
);
//======================UpdateTask=================
export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async (id, { dispatch }) => {
    try {
      console.log(id, "update doc>>>>>>");
      const docRef = doc(db, "tasks", id);
      await updateDoc(docRef, { completed: true });
    } catch (error) {
      console.log(error.message);
    }
  }
);
