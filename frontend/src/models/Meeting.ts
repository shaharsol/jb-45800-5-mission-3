import type Team from "./Team"

export default interface Meeting {
    meetingId: number
    teamId: number
    startTime: string
    endTime: string
    description: string
    room: string
    team?: Team
}
