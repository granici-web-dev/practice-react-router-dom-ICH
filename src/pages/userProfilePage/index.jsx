import { useParams } from 'react-router-dom';

function UserProfilePage() {
  const { name, age } = useParams();

  return (
    <div>
      <h1>User Profile: </h1>
      <p>{name} <span>{age}</span> </p>
    </div>
  );
}

export default UserProfilePage;
