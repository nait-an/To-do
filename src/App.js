import { React, Component } from "react";
import "./App.css";
import ToDO from "./components/To-do.component";
import ListCo from "./components/List.component";
import Task from "./components/Task.component";

class App extends Component {
  constructor() {
    super();
    this.state = {
      Tasks: [],
      Task: {},
    };
  }

  handleChange = e => {
    const newTask = {
      id: crypto.randomUUID(),
      Text: e.target.value,
    };
    this.setState({ Task: newTask });
  };

  handleAddTask = () => {
    if (this.state.Task.Text.trim() === "") return;
    this.setState({
      Tasks: [...this.state.Tasks, this.state.Task],
      Task: { id: "", Text: "" },
    });
  };

  handleDelete = index => {
    this.setState({ Tasks: this.state.Tasks.filter((_, i) => i !== index) });
  };

  render() {
    return (
      <div className="app">
        <h1>My To-Do List ✅</h1>
        <ToDO
          handleChange={this.handleChange}
          handleAddTask={this.handleAddTask}
          task={this.state.Task}
        />
        <ListCo
          tasks={this.state.Tasks}
          handleDelete={this.handleDelete}
        />
      </div>
    );
  }
}

export default App;
