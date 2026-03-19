import  {useEffect} from 'react';
import { webLastAccessedScreen } from '../../store/actions/loginRegister';
import { useDispatch, useSelector } from "react-redux";

const useWebLastAccessScreen = (path,coAppCnt='') => {
    const dispatch = useDispatch();

    let currentPath = useSelector((state)=> state.loginReg.webLast_accessed_screen);
   useEffect(()=> {
       if(path !== currentPath ) {
           dispatch(webLastAccessedScreen(path,coAppCnt))
       }
    return()=> dispatch(webLastAccessedScreen(path,coAppCnt))
   // eslint-disable-next-line react-hooks/exhaustive-deps
   },[path !== currentPath])
}

export default useWebLastAccessScreen;
