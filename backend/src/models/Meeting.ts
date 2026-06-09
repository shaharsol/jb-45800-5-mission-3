import { AllowNull, AutoIncrement, BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import Team from "./Team";

@Table({
    tableName: 'meetings',
    timestamps: false
})
export default class Meeting extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    meetingId: number

    @ForeignKey(() => Team)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    teamId: number

    @AllowNull(false)
    @Column(DataType.DATE)
    startTime: Date

    @AllowNull(false)
    @Column(DataType.DATE)
    endTime: Date

    @AllowNull(false)
    @Column(DataType.TEXT)
    description: string

    @AllowNull(false)
    @Column(DataType.STRING)
    room: string

    @BelongsTo(() => Team)
    team: Team
}
