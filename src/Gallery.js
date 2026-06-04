// Move me to Profile.js!
export function Profile() {
  return (
    <img
      src="https://upload.wikimedia.org/wikipedia/en/2/21/Alan_L_Hart.jpeg"
      alt="Alan L. Hart"
      width='150' height={150}
    />
  );
}

export default function Gallery() {
    return (
        <section>
            <h1>Amazing scientists</h1> 
            <Profile />
            <Profile />
            <Profile />
        </section>
    );
}