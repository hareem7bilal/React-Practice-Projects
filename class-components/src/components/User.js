import classes from './User.module.css';
import { Component } from 'react';

// const User = (props) => {
//   return <li className={classes.user}>{props.name}</li>;
// };


//classes are not a React concept, but modern JavaScript concept
//class-based components can work with functional components. However, using functional components is the preferred way to create components in React
//there is no reason to use class-based componets, except when using error boundaries
//Prior to React 16, class-based components were the only way to create components with state and lifecycle methods. However, with the introduction of hooks in React 16.8, functional components can now also manage state and lifecycle methods.
//class-based components cant use React hooks
//By extending the Component class, we can create a new class that has all the functionality of the Component class (e.g providing lifecycle methods, state management, props etc.)
class User extends Component {

  componentWillUnmount() {
    //Cleanup code
    //This method is called just before the component is removed from the DOM
    console.log('Component is unmounting');
  }

  //the render method is equivalent to the return statement in a functional component
  render() {
    return <li className={classes.user}>{this.props.name}</li>;
  }
}

export default User;
