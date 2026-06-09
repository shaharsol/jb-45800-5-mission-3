import { Routes, Route } from "react-router-dom";
import Home from "../../pages/Home";
import About from "../../pages/About";
import Meetings from "../../pages/Meetings";
import AddMeeting from "../../pages/AddMeeting";
import UpdateMeeting from "../../pages/UpdateMeeting";

export default function Main() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/meetings" element={<Meetings />} />
            <Route path="/add-meeting" element={<AddMeeting />} />
            <Route path="/update-meeting/:meetingId" element={<UpdateMeeting />} />
        </Routes>
    )
}