import { useState } from "react";
import { useUserInfo, useUserInfoList } from "./store/zustandStore";
import UserInfoListBox from "./UserInfoListBox";

function Zustand03() {
    const [ user, setUser ] = useState({
        username: "",
        email: "",
        phone: "",
    })

    const handleOnChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        })
    }

    const { setUserInfoList } = useUserInfoList();

    const handleOnClick = () => {
        setUserInfoList(user); 
    }

    /**
     * 사용자 정보를 입력받은 후 확인을 눌렀을 때 UserInfoBox 컴포넌트에서 출력
     */
    return <div>
        <div>
            <input name="username" value={user.username} type="text" placeholder="사용자이름" onChange={handleOnChange}/>
            <input name="email" value={user.email} type="text" placeholder="이메일" onChange={handleOnChange}/>
            <input name="phone" value={user.phone} type="text" placeholder="연락처" onChange={handleOnChange}/>
            <button onClick={handleOnClick}>추가</button>
        </div>
        <UserInfoListBox />
    </div>
}

export default Zustand03;