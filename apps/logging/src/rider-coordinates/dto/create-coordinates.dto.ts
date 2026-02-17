import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateCoordinatesDto {


    @IsNumber()
    @IsNotEmpty()
    lng: number;

    @IsNumber()
    @IsNotEmpty()
    lat: number;


    rider: string;
}