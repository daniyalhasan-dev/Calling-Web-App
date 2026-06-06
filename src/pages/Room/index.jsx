import React from "react";
import { useParams } from "react-router-dom";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const RoomPage = () => {
  const { roomId } = useParams();

  const myMeeting = async (element) => {
    const appID = 321322237;
    const serverSecret = "7b0f1dfb9502218025d00279457bf312";
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomId,
      Date.now().toString(),
      "Daniyal",
    );
    const zc = ZegoUIKitPrebuilt.create(kitToken);
    zc.joinRoom({
        container: element,
        sharedLinks: [
            {
                name: "Copy Link",
                url: `http://localhost:5173/room/${roomId}`
            }
        ],
        scenario: {
            mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        showScreenSharingButton: true,
    })
  };

  return <div>
    <div ref={myMeeting}/>
  </div>;
};

export default RoomPage;
