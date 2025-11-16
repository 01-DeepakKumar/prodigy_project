import { createContext ,useContext,usestate} from "react";

import { AuthContext } from "./AuthContext";


export const ChatContext=createContext();


export const ChatProvider=({children})=>{
    const [messages,setMessages]=useSate([]);

    const [users,setUsers]=usestate([]);

    const [selectedUser,setselectedUser]=useState(null)

    const [unseenMessages,setunseenMessages]=usestate({});
    const {socket,axios}=useContext(AuthContext);

    //function to get all users for sidebar

    const getUsers=async()=>{

        try {

            const {data}=await axios.get("/api/messages/users");
            if(data.success){
                setUsers(data.Users)
                setunseenMessages(data.unseenMessages)

            }
            
        } catch (error) {
            toast.error(error.message)
            
        }

    }

    //function to get messages for selected user

    const getMessages=async(userId)=>{

        try {

            await axios.get('api/messages/${userId}');
            
        } catch (error) {
            
        }

    }


    const value={

    }
}
