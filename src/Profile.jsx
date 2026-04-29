import { useState } from 'react';
import pfp from '../public/2026-Mercedes-AMG-F1-W17-E-Performance-003-2160 (1).jpg';


const Profile = () => {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '50px'}}>
      <h3>3. Profile Component</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        <img src={pfp} style={{ width: '50px', height: '50px', borderRadius: '50%',  }}></img>
        <div>
          <div style={{ marginBottom: '10px' }}> 
          <h4 style={{ margin: 0 }}>John Doe {isFollowing ? "(Following)" : ""}</h4>
          <h5 style={{ margin: 0, marginTop: '2px', }}>Follow for more</h5>
          </div>
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            style={{ 
              backgroundColor: isFollowing ? 'yellow' : '#0095f6',
              color: isFollowing ? 'black' : 'white',
              border: 'none',
              padding: '5px 15px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;