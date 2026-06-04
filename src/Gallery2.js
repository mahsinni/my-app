// Move me to Profile.js!
import lizard from './components/lizard.jpg';
import pikmin from './components/pikmin.jpg';
import finn from './components/finn.jpg';

function Profile() {
  return (
    <img
      src={lizard}
      alt="lizard"
      width='150' height="150"
    />
  );
}

function Profile2() {
  return (
    <img
      src={pikmin}
      alt="Pikmin"
      width='150' height="150"
    />
  );
}

function Profile3() {
  return (
    <img
      src={finn}
      alt="Finn"
      width='150' height="150"
    />
  );
}

export default function Gallery2() {
    return (
        <section>
            <h1>lizard</h1> 
            <Profile />
            <Profile2 />
            <Profile3 />
        </section>
    );
}