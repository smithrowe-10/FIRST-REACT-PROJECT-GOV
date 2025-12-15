import { useEffect, useState } from "react";

function UseEffect04() {

    // num 상태
    // num 상태의 제곱 값을 화면에 출력하시오.
    // 단 처음 num이 0 일때에는
    // '숫자를 증가시켜 결과를 확인하세요'
    // 라는 안내메세지를 alert로 출력
    // 0밑으로는 ㄴㄴ

    const [num, setNum] = useState(0);
    const [result, setResult] = useState(0);
    const [isZero, setIsZero] = useState(true);



    // useEffect (() => {
    //     setResult(Math.pow(num, 2));
    // }, [num])            
    // 렌더링 최대한 줄이기


    useEffect (() => {
        setIsZero(result === 0);
    }, [result])


    useEffect (() => {
        if(isZero) {
            setTimeout(() => {
                alert("숫자를 증가시켜 결과를 확인하세요.")
            }, 100)
            setIsZero(false)
        }
    }, [isZero])



    const handleOnClick = (value) => {
        setNum(num + value);
        setResult((num + value) ** 2)
    }

    return <>
        <h2>{num}</h2>
        <button  onClick={() => handleOnClick(1)}>1증가</button>
        <button disabled={num === 0} onClick={() => handleOnClick(-1)}>1감소</button>
        <h2>num제곱 : {result}</h2>
    </>
}

export default UseEffect04;