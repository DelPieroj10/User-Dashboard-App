export function UserCard({ user, onClick }) {
  return (
    <div className="col-md-4">
      <div 
        className="user-card card mb-3" 
        onClick={onClick}
      >
        <div className="card_body">
          <h5 className="card-title">{user.name}</h5>
        </div>
      </div>
    </div>
  );
}
