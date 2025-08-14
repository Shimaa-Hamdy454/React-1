function UserCart({ name, avatar, email }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
}

export default UserCart;