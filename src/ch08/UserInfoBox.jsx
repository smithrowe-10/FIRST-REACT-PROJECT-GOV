import { useUserInfo } from "./store/zustandStore";


function UserInfoBox() {

    const { userInfo } = useUserInfo();
    const { username, email, phone } = userInfo;

    return <ul>
        <li>사용자명: {username}</li>
        <li>이메일: {email}</li>
        <li>연락처: {phone}</li>
    </ul>
}

export default UserInfoBox;