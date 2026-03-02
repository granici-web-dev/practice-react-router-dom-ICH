import { users } from '../../data/users';

function UsersPage() {
  return <ul>
    {users.map((user) => {
      return <li key={user.userId}>{user}</li>
    })}
  </ul>;
}

export default UsersPage;
