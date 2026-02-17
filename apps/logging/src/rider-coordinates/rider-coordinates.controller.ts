import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateCoordinatesDto } from './dto/create-coordinates.dto';
import { RiderCoordinatesService } from './rider-coordinates.service';

@Controller('rider-coordinates')
export class RiderCoordinatesController {


    constructor(
        private coordinatesService: RiderCoordinatesService
    ) { }

    @Get(':id')
    async getRiderCoordinates(@Param() params: any) {
        console.log('params', params.id);
        return this.coordinatesService.getRiderCoordinates(params.id)
    }

    @Post()
    async saveRiderCoordinates(@Body() createCoordinatesDto: CreateCoordinatesDto) {
        return this.coordinatesService.saveRiderCoordinates(createCoordinatesDto);
    }

}
