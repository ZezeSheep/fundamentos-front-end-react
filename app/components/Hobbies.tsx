const hobbies = ['Calistenia','Perfume','Hambuguer']


export const Hobbies = () => {
    const [hobbyPreferido, ...outrosHobbies] = hobbies;

    const novosHobbies = ["Festas"];

    const meusHobbies = [...outrosHobbies, ...novosHobbies];
    return (
        <div>
            <p>Esse são os meus hobbies</p>
            <ul className="list-disc pl-10">
                {hobbies.map((hobby, i) => <li key={`hobby-${i}`}>{hobby}</li>)}
            </ul>
        </div>
        
    );
};