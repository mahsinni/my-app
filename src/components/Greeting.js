// src/components/Greeting.js
function formatName(user){
  return user.firstName+ ' ' + user.lastName;
}

const user = {
  firstName: 'Hsin-Ni',
  lastName: 'Ma'
};

function Greeting() {
  return <h1>Hello, {formatName(user)}!</h1>;
}

export default Greeting;