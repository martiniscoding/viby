import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/MessageSlice";

function getUserMessages() {
  const dispatch = useDispatch();
  const message = useSelector((state) => {
    return state.message;
  });
  
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/message/getall/${message.selectedUser._id}`,
          { withCredentials: true }
        );
        dispatch(setMessages(res.data.conversation.messages));
        console.log(res.data.conversation.messages);
      } catch (error) {
        console.log(error.message);
      }
    }
    fetchMessages();
  }, [message.selectedUser]);
}

export default getUserMessages;
