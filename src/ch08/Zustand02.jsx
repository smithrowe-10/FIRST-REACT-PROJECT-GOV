import { useState } from "react";
import UserInfoBox from "./UserInfoBox";
import { useUserInfo } from "./store/zustandStore";

function Zustand02() {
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

    const { setUserInfo } = useUserInfo();

    const handleOnClick = () => {
        setUserInfo(user); 
    }

    /**
     * 사용자 정보를 입력받은 후 확인을 눌렀을 때 UserInfoBox 컴포넌트에서 출력
     */
    return <div>
        <div>
            <input name="username" value={user.username} type="text" placeholder="사용자이름" onChange={handleOnChange}/>
            <input name="email" value={user.email} type="text" placeholder="이메일" onChange={handleOnChange}/>
            <input name="phone" value={user.phone} type="text" placeholder="연락처" onChange={handleOnChange}/>
            <button onClick={handleOnClick}>확인</button>
        </div>
        <UserInfoBox />
    </div>
}

export default Zustand02;