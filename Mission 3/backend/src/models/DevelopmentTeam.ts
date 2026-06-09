import { Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import Meeting from "./Meeting";

@Table({
    tableName: "development_teams",
    timestamps: false
})
export default class DevelopmentTeam extends Model {
    @PrimaryKey
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true
    })
    declare teamId: number;

    @Column({
        type: DataType.STRING(100),
        allowNull: false
    })
    declare teamName: string;

    @HasMany(() => Meeting)
    declare meetings: Meeting[];
}
