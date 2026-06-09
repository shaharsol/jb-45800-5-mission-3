import { Column, DataType, ForeignKey, Model, PrimaryKey, Table, BelongsTo } from "sequelize-typescript";
import DevelopmentTeam from "./DevelopmentTeam";

@Table({
    tableName: "meetings",
    timestamps: false
})
export default class Meeting extends Model {
    @PrimaryKey
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true
    })
    declare meetingId: number;

    @ForeignKey(() => DevelopmentTeam)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare teamId: number;

    @Column({
        type: DataType.DATE,
        allowNull: false
    })
    declare startDateTime: Date;

    @Column({
        type: DataType.DATE,
        allowNull: false
    })
    declare endDateTime: Date;

    @Column({
        type: DataType.TEXT,
        allowNull: false
    })
    declare description: string;

    @Column({
        type: DataType.STRING(100),
        allowNull: false
    })
    declare meetingRoom: string;

    @BelongsTo(() => DevelopmentTeam)
    declare team: DevelopmentTeam;
}
