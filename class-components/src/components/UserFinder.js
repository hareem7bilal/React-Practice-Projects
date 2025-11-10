import { Fragment, useState, useEffect } from 'react';
import { Component } from 'react';

import Users from './Users';
import classes from './UserFinder.module.css';
import UsersContext from '../store/users-context';
import ErrorBoundary from './ErrorBoundary';

// const UserFinder = () => {
//   const [filteredUsers, setFilteredUsers] = useState(DUMMY_USERS);
//   const [searchTerm, setSearchTerm] = useState('');

//   useEffect(() => {
//     setFilteredUsers(
//       DUMMY_USERS.filter((user) => user.name.includes(searchTerm))
//     );
//   }, [searchTerm]);

//   const searchChangeHandler = (event) => {
//     setSearchTerm(event.target.value);
//   };

//   return (
//     <Fragment>
//       <div className={classes.finder}>
//         <input type='search' onChange={searchChangeHandler} />
//       </div>
//       <Users users={filteredUsers} />
//     </Fragment>
//   );
// };
//Stick to functional components unless you need to use lifecycle methods or error boundaries
//Functional components are easier to read and understand, more efficient than class-based components, leaner and more flexible
class UserFinder extends Component {
    //a class-based componet cant be connected to multiple contexts.
    //If you need more than 1 context per component, you can use the useContext hook in a functional component
    static contextType = UsersContext;

    constructor() {
        super();
        this.state = {
            filteredUsers: [],
            searchTerm: '',
        };
    }

    searchChangeHandler(event) {
        this.setState({ searchTerm: event.target.value });
    }

    componentDidMount() {
        //Send http request to fetch data
        //In this case, we are using dummy data
        this.setState({ filteredUsers: this.context.users });
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.searchTerm !== this.state.searchTerm) {
            this.setState({
                filteredUsers: this.context.users.filter((user) =>
                    user.name.includes(this.state.searchTerm)
                ),
            });
        }
    }

    render() {
        const filteredUsers = this.state.filteredUsers.filter((user) =>
            user.name.includes(this.state.searchTerm)
        );

        return (
            <Fragment>
                {/* <UsersContext.Consumer></UsersContext.Consumer> */}
                <div className={classes.finder}>
                    <input
                        type='search'
                        onChange={this.searchChangeHandler.bind(this)}
                    />
                </div>
                <ErrorBoundary><Users users={filteredUsers} /></ErrorBoundary>

            </Fragment>
        );
    }
}

export default UserFinder;