import React from 'react';
//Error boundaries are a way to catch errors in React components. They are a higher-order component that can catch errors in their child components and display a fallback UI instead of crashing the entire application.

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  //static getDerivedStateFromError is a lifecycle method that is called when an error is thrown in a child component
  //It allows you to update the state of the error boundary component to indicate that an error has occurred
  //It is called before the render method, so you can use it to update the state of the error boundary component
  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  //Whenever we add componentDidCatch lifecycle method to a class-based component, it becomes an error boundary
  //componentDidCatch is called when an error is thrown in the component or its children
  componentDidCatch(error, errorInfo) {
    console.error("Error caught in ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;