import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AddTaskForm } from './components/AddTaskForm';
import axios from "axios";
import React, { useState, useEffect } from 'react';
import { API_URL } from './utils';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

export default function App() {
  const [task, setTask] = useState([]);

  const fetchTask = async () => {
    try {
      const { data } = await axios.get(API_URL);

      setTask(data);
    } catch (error) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTask();
  },);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <AddTaskForm fetchTask={fetchTask}/>
      {task.map((task) => (
         <Task task={task} key={task.id} fetchTask={fetchTask}/>
      ))}
      <Task />
    </ThemeProvider>
  );
}

