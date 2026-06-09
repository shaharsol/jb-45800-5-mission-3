import { Route, Routes } from "react-router-dom";
import Home from "../../pages/home/Home";
import About from "../../pages/about/About";
import MeetingsList from "../../meetings/meetings-list/MeetingsList";
import MeetingForm from "../../meetings/meeting-form/MeetingForm";

export default function Main() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/meetings" element={<MeetingsList />} />
            <Route path="/add-meeting" element={<MeetingForm />} />
            <Route path="/edit-meeting/:meetingId" element={<MeetingForm />} />
        </Routes>
    )
}
