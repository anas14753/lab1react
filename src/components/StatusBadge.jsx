export default function StatusBadge() {
  const isOnline = true; // Change this to false to test the other state [cite: 136]

  return (
    <div style={{ 
      border: '1px solid #ccc', 
      padding: '10px', 
      [cite_start]color: isOnline ? 'green' : 'red' // Conditional styling [cite: 128-130]
    }}>
      <p>User is currently {isOnline ? 'Online' : 'Offline'}</p>
    </div>
  );
}