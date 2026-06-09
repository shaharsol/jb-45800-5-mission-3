import { AllowNull, AutoIncrement, Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import Meeting from "./Meeting";

@Table({
    tableName: 'teams',
    timestamps: false
})
export default class Team extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    teamId: number

    @AllowNull(false)
    @Column(DataType.STRING)
    teamName: string

    @HasMany(() => Meeting)
    meetings: Meeting[]
}
