import{configureStore} from '@reduxjs/toolkit'
import userReduscer from '../slice/UserSlice'

export const store =configureStore({
    devTools:true,
    reducer:{
        user:userReduscer
    }

})
