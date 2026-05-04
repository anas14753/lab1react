import './UserCard.css'; // Assume you create a CSS file for card styling

export default function UserCard({ name, email, role }) {
  return (
    <div className="user-card" style={{ border: '1px solid grey', padding: '1rem', margin: '1rem' }}>
      <h3>{name}</h3>
      <p>Email: {email}</p>
      <p>Role: {role}</p>
    </div>
  );
}
