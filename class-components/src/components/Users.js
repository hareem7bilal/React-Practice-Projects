// import { useState } from 'react';
import User from './User';
import { Component } from 'react';
import classes from './Users.module.css';

class Users extends Component {
  constructor() {
    super(); //calls the constructor of the parent class (Component)
    //with class-based components, state is always an object
    this.state = {
      showUsers: true,
    };
  }

  toggleUsersHandler() {
    this.setState((curState) => {
      //React merges the state object with the new state object. It doesnt overwrite the state object
      return { showUsers: !curState.showUsers };
    });
  }

  //Class-based components have a lifecycle. The lifecycle methods are called at different stages of the component's lifecycle. The most important lifecycle methods are:
  //componentDidMount: called after the component is mounted (added to the DOM). It is equivalent to the useEffect hook with an empty dependency array in functional components.
  //componentDidUpdate: called after the component is updated (re-rendered). It is equivalent to the useEffect hook with a dependency array in functional components.
  // componentWillUnmount is invoked just before a component is removed from the DOM. It serves the same purpose as the cleanup function in the useEffect hook — called either before the effect re-runs or when the component is unmounted.
  //componentDidCatch: called when an error is thrown in the component or its children
  componentDidUpdate() {
    //try catch blocks only catch errors in the current function. They do not catch errors in child components.
    //If you want to catch errors in child components, you need to use the componentDidCatch lifecycle method
    //or the ErrorBoundary component
    if(this.props.users.length === 0) {
      throw new Error('No users provided!');
    }
  }
  
  render() {
    const usersList = (
      <ul>
        {this.props.users.map((user) => (
          <User key={user.id} name={user.name} />
        ))}
      </ul>
    );

    return (
      <div className={classes.users}>
        {/* We need to bind the toggleUsersHandler method to the current instance of the class. 
        This is because the this keyword in JavaScript refers to the object that is executing the current function. 
        In a class-based component, this refers to the instance of the class. 
        However, when we pass a method as a callback (like in an onClick event), this will not refer to the class instance anymore. */}
        <button onClick={this.toggleUsersHandler.bind(this)}>
          {this.state.showUsers ? 'Hide' : 'Show'} Users
        </button>
        {this.state.showUsers && usersList}
      </div>
    );
  }
}

// const Users = () => {
//   const [showUsers, setShowUsers] = useState(true);

//   const toggleUsersHandler = () => {
// the state updating function overwrites the state object with the new state object
//     setShowUsers((curState) => !curState);
//   };

//   const usersList = (
//     <ul>
//       {DUMMY_USERS.map((user) => (
//         <User key={user.id} name={user.name} />
//       ))}
//     </ul>
//   );

//   return (
//     <div className={classes.users}>
//       <button onClick={toggleUsersHandler}>
//         {showUsers ? 'Hide' : 'Show'} Users
//       </button>
//       {showUsers && usersList}
//     </div>
//   );
// };

export default Users;
