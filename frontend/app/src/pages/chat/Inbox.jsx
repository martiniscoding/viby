import React, { useEffect, useRef, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { LuMessageCirclePlus } from "react-icons/lu";
import { useDispatch, useSelector } from "react-redux";
import InboxImage from "../../assets/image.png";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { setMessages, setSelectedUser } from "../../redux/MessageSlice";
import axios from "axios";

export default function Inbox() {
  const socket = useSelector((state) => {
    return state.socket;
  });
  const message = useSelector((state) => {
    return state.message;
  });
  const clickPersonToChatWith = async (user) => {
    dispatch(setSelectedUser(user));
  };

  const [input, setInput] = useState();

  const dispatch = useDispatch();

  const navigate = useNavigate();
  const user = useSelector((state) => {
    return state.user;
  });
  const sendMessage = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost:8000/api/message/send/${message.selectedUser._id}`,
        {
          message: input,
        },
        {
          withCredentials: true,
        }
      );
      if (res.data.success == true) {
        setInput("");
      }
      dispatch(setMessages([...message.messages, res.data.message]));
      console.log(res.data.message);
    } catch (error) {
      console.log(error.message);
    }
  };
  const getAllMessages = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/message/getall/${message.selectedUser._id}`,
        { withCredentials: true }
      );
      console.log(res.data);
      dispatch(setMessages(res.data.conversation));
    } catch (e) {
      console.log(e.message);
    }
  };
  useEffect(() => {
    getAllMessages();
  }, [message.selectedUser]);

  useEffect(() => {
    socket.socket?.on("newmessage", (mess) => {
      dispatch(setMessages([...message.messages, mess]));
    });
  }, []);
  const scroll = useRef();

  return (
    <div className="text-white flex ">
      <div className="flex-[1] min-h-screen border-r">
        <div className="m-5 ">
          <div className="flex justify-between text-xl items-center font-bold">
            <div
              className="flex gap-2 items-center"
              onClick={() => {
                navigate(-1);
              }}
            >
              <IoMdArrowRoundBack />
              <p>satyam_4251</p>
            </div>
            <LuMessageCirclePlus className="size-7" />
          </div>
          <div className="mt-5 relative ">
            <FaSearch className="absolute top-2 left-3 " />
            <input
              type="text"
              className="w-[90%] bg-zinc-500 rounded-xl h-9 text-center text-xl"
              placeholder="search"
            />
          </div>
          <div className=" h-20 mt-6 p-4 relative">
            <div className="  ">
              <input
                type="text "
                className="bg-zinc-400 w-15 h-8 rounded-sm absolute top-1 left-5 text-black"
                placeholder="Note.."
              />
              <img
                src={user.userData.photo.url}
                className="rounded-full size-20"
                alt=""
              />
            </div>
          </div>
          <div className="my-4  flex justify-between">
            <p className="font-bold">Messages</p>
            <p>Request</p>
          </div>
          <div>
            {user.allUsers.map((user) => {
              return (
                <div
                  className="flex gap-3 my-3 relative"
                  onClick={() => {
                    clickPersonToChatWith(user);
                  }}
                >
                  {socket.onlineUsers.includes(user._id) && (
                    <div className=" absolute bg-green-500 size-3 rounded-full"></div>
                  )}
                  <div>
                    <img
                      src={user.photo.url}
                      className="rounded-full size-12"
                      alt=""
                    />
                  </div>
                  <div> {user.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex-[4] ">
        <div className="flex flex-col  gap-2 ">
          {message.selectedUser ? (
            <div className="h-[20px] p-4">
              <div className="flex flex-col ">
                <div className=" flex gap-3 border-b ">
                  <div>
                    <img
                      src={message.selectedUser.photo.url}
                      className="size-15 rounded-full"
                      alt=""
                    />
                  </div>
                  <div className="flex flex-col items-center mt-1 ">
                    <p className="font-bold">{message.selectedUser.name}</p>
                    <p>{message.selectedUser.userName}</p>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                  {message.messages &&
                    message.messages.map((mess, index) => {
                      const isMe = mess.sender == user.userData._id;

                      return (
                        <div
                          key={index}
                          className={`flex ${
                            isMe ? "justify-end" : "justify-start"
                          } mb-2`}
                        >
                          <div
                            className={`px-4 py-2 rounded-2xl text-white break-words ${
                              isMe ? "bg-red-900" : "bg-blue-900"
                            } max-w-[70%]`}
                          >
                            {mess.message}
                          </div>
                        </div>
                      );
                    })}
                </div>
                <div className="flex flex-col gap-2 ">{}</div>
                <form className="  fixed bottom-10 w-full ">
                  <input
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                    }}
                    type="text"
                    className=" border w-full h-10 rounded-full"
                    placeholder="enter message"
                  />
                  <button
                    onClick={sendMessage}
                    className="text-blue-600 bg-white rounded-2xl px-4"
                  >
                    send
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="h-screen flex flex-col items-center justify-center">
              <div>
                <img src={InboxImage} alt="" />
              </div>
              <div>Your messages</div>
              <div>Send private photos and messages to a friend or group.</div>
              <div>
                <button className="bg-[#4F46E5] rounded-sm w-30 py-1 px-2">
                  Send Message
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
