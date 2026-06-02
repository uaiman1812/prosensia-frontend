function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '3rem 4rem',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{
          fontSize: '2rem',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          ProSensia Frontend: Online
        </h1>
        <p style={{ color: '#666', marginBottom: '1.5rem' }}>
          Full Stack Development Internship
        </p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: '#f0f0f0',
          padding: '8px 16px',
          borderRadius: '50px',
          fontSize: '0.875rem'
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            backgroundColor: '#4caf50',
            borderRadius: '50%',
            display: 'inline-block'
          }}></span>
          System Operational
        </div>
      </div>
    </div>
  );
}

export default App;