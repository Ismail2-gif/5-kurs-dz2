import "./style.css"

const UserCard = ({user, isPremium}) => {

    return (
        <div className="container">
            <div className={`card ${isPremium ? "premium" : ""}`}  style={{backgroundImage:`url(${user.image})`}}>
                {isPremium && <span className="status">PREMIUM</span>}
                <div className="card_info">
                 <h3>{user.name}</h3>
                    <span>Age: {user.age}</span>
                    <p>Role: {user.role}</p>
                    <p>Rase: {user.race}</p>
                </div>
            </div>
        </div>
    )
}
export default UserCard;