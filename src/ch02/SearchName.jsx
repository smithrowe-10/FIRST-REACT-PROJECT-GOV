import { useState } from "react";


function SearchName() {

    const profiles = [
        {
            name: "김준일",
            age: 32,
        },
        {
            name: "김준이",
            age: 33,
        },
        {
            name: "김준삼",
            age: 34,
        },
        {
            name: "서민재",
            age: 20,
        },
    ]

    const [searchName, setSearchName] = useState("");
    const [value, setValue] = useState("값 없음");

    const search = (e) => {

        {setSearchName(e.target.value)};
        setValue("값 없음")
        
        // for(let i = 0; i < profiles.length; i++) {
        //     if (profiles[i].name === e.target.value) {
        //         setValue(profiles[i].age);
        //         break;
        //     } 
        // }

        // profiles.forEach((profile) => {
        //     if (profile.name === e.target.value) {
        //         setValue(profile.age)
        //     }
        // })

        // const foundProfile = profiles.filter((profile) => {
        //     return profile.name === e.target.value;
        // })
        // if (!!foundProfile.length) {
        //     setValue(foundProfile[0].age)
        // }

        const foundProfile = profiles.find((profile) => {
            
        });
        if (!!foundProfile.length) {

        }


    }



    return <>
        <input type="text" placeholder="이름을 검색하세요" onChange={search}/>
        <h2>{value}</h2>
    </>
}

export default SearchName;