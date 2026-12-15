import { IsBoolean, IsEnum, IsNumber, IsPositive, IsString, Min } from "class-validator";
import { gameType } from "../../generated/prisma/browser.js";

export class CreateBoardgameDto {

    @IsString()
    name: string;
    @IsNumber()
    playerCount: number;
    @IsBoolean()
    inStock: boolean;
    @IsEnum(gameType)
    type: gameType;
    @IsNumber()
    @IsPositive()
    playTime: number;
    @IsNumber()
    @IsPositive()
    @Min(1)
    price: number;
}
