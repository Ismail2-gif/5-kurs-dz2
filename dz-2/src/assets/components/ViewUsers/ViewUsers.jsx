import "./style.css"
import UserCard from "../UsersCard/UsersCord";

const UsersList = () => {
    const users = [
        {   
            id: 1,
            image: "https://i.pinimg.com/736x/7f/db/3b/7fdb3b1c2b6dcbe8decdd14af1f56bba.jpg",
            name: "Rodjer",
            age: 42,
            role: "Murderer",
            race: "Werewolf",
            premium: true
        },
        {   
            id: 2,
            image: "https://i.pinimg.com/736x/d5/d9/90/d5d9901119e4a5532192e6deb30668b5.jpg",
            name: "Hayabusa",
            age: 21,
            role: "Murderer",
            race: "Ninja",
            premium: true
        },
        {   
            id: 3,
            image: "https://w0.peakpx.com/wallpaper/286/872/HD-wallpaper-hanabi-mlbb-hero-legend-legends-maskman-mm-moba-mobile-skin-woman-thumbnail.jpg",
            name: "Hanabi",
            age: 18,
            role: "Shooter",
            race: "Ninja",
            premium: false
        },
        {   
            id: 4,
            image: "https://i.pinimg.com/736x/80/a6/05/80a6059a2c33af4fddcf4a9baea95ab2.jpg",
            name: "Kagura",
            age: 20,
            role: "Magician",
            race: "Ninja",
            premium: false
        },
        {   
            id: 5,
            image: "https://i.pinimg.com/1200x/ec/95/19/ec9519bfce9e761f2b2b04c087f5da4c.jpg",
            name: "Hanzo",
            age: 32,
            role: "Murderer",
            race: "Ninja",
            premium: false
        },
        {   
            id: 6,
            image: "https://i.pinimg.com/1200x/2f/a8/7f/2fa87f97eac46888f03f88699bf4cd25.jpg",
            name: "Yuthong",
            age: 45,
            role: "Fighter",
            race: "Humen",
            premium: true
        },
        {   
            id: 7,
            image: "https://w0.peakpx.com/wallpaper/7/962/HD-wallpaper-chou-mlbb-fighter-gaming-hero-legend-legends-ml-moba-mobile.jpg",
            name: "Chu",
            age: 24,
            role: "Fighter",
            race: "Humen",
            premium: false
        },
        {   
            id: 8,
            image: "https://i.pinimg.com/736x/b9/92/12/b99212e5e4de8ada5d486307117fac76.jpg",
            name: "Gwinevra",
            age: 19,
            role: "Fighter",
            race: "Humen",
            premium: true
        },
        {   
            id: 9,
            image: "https://i.pinimg.com/1200x/7c/33/73/7c337374a8640111391475aeef5a976a.jpg",
            name: "Dyrroth",
            age: 18,
            role: "Fighter",
            race: "Demon",
            premium: false
        },
        {   
            id: 10,
            image: "https://i.pinimg.com/736x/0b/18/4a/0b184a6e26ec979db60600259bd99249.jpg",
            name: "Selena",
            age: 121,
            role: "Magician",
            race: "Elf",
            premium: true
        },
        {   
            id: 11,
            image: "https://i.pinimg.com/736x/11/c2/c1/11c2c138c08df6a55944e5a0904f507b.jpg",
            name: "Mia",
            age: 123,
            role: "Shooter",
            race: "Elf",
            premium: false
        },
        {   
            id: 12,
            image: "https://i.pinimg.com/1200x/1b/d4/be/1bd4be8a9a1a6772659e86dc7d722e38.jpg",
            name: "Carina",
            age: 121,
            role: "Murderer",
            race: "Elf",
            premium: true
        },
        {   
            id: 13,
            image: "https://i.pinimg.com/736x/7e/62/81/7e62815679447da60721fd1ee8f242f2.jpg",
            name: "Irithel",
            age: 231,
            role: "Shooter",
            race: "Elf",
            premium: false
        },
        {   
            id: 14,
            image: "https://i.pinimg.com/474x/d6/47/4d/d6474df39f0e1b060f7cc3e8391f16fd.jpg",
            name: "Estes",
            age: 344,
            role: "Support",
            race: "Elf",
            premium: false
        },
        {   
            id: 15,
            image: "https://i.pinimg.com/736x/cc/88/cd/cc88cd4f17d70b40d11692bf7d37b2bc.jpg",
            name: "Saber",
            age: 20,
            role: "Murderer",
            race: "Ciborg",
            premium: true
        },
        {   
            id: 16,
            image: "https://i.pinimg.com/1200x/68/26/56/682656d028cdd9895b5fa4ff2affa747.jpg",
            name: "Alpha",
            age: 32,
            role: "Fighter",
            race: "Ciborg",
            premium: true
        },
        {   
            id: 17,
            image: "https://i.pinimg.com/736x/f2/7d/51/f27d51763f44bff2ef354a2619d02c94.jpg",
            name: "Alucard",
            age: 23,
            role: "Murderer",
            race: "Humen",
            premium: true
        },
        {   
            id: 18,
            image: "https://i.pinimg.com/1200x/51/c9/f0/51c9f000e43342c408900bcb7e94ace7.jpg",
            name: "Iv",
            age: 100000,
            role: "Magician",
            race: "God",
            premium: false
        },
        {   
            id: 19,
            image: "https://i.pinimg.com/736x/bd/56/3b/bd563b23dc550ba93a83263d4a3e9176.jpg",
            name: "Thamuz",
            age: 564,
            role: "Fighter",
            race: "Demon",
            premium: false
        },
        {   
            id: 20,
            image: "https://i.pinimg.com/736x/43/3c/96/433c9618d152c711f9bd3e6b9e06fd2d.jpg",
            name: "Alice",
            age: 355,
            role: "Tank",
            race: "Demon",
            premium: true
        },
        
    ]
    
    return (
        <div className="usersContainer">
            {  users.map(user => (
            <UserCard key={user.id} user={user} isPremium={user.premium}/>

        ))}
        </div>
    )

    
}
export default UsersList;