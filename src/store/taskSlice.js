import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [],
    loading: false,
    deleteLoading: "",
  },
  reducers: {
    getAllTasks: (state, action) => {
      state.list = action.payload;
    },
    addTask: (state, action) => {
      console.log(action.payload, "data>>>>>>");
      const newTask = {
        ...action.payload,
        text: action.payload.task,
      };
      state.list.push(newTask);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setDeleteLoading: (state, action) => {
      state.deleteLoading = action.payload;
    },
  },
});
export const { addTask, setLoading, getAllTasks, setDeleteLoading } =
  tasksSlice.actions;
export default tasksSlice.reducer;
