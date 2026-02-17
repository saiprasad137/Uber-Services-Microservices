import { Controller, Get, Param } from '@nestjs/common';
import { RiderService } from './rider.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller('rider')
export class RiderController {
  constructor(private readonly riderService: RiderService) { }


  @MessagePattern({ cmd: 'get-rider' })
  // @Get(':id')
  async getRiderById(@Param() data: any) {

    try {
      console.log('data in rider service', data);
      return Promise.resolve({
        _id: data.id,
        firstName: "Sai Prasad",
        lastName: "Vodela",
        email: "saiprasadvodela@gmail.com"
      })

    } catch (error) {
      console.log('error in getRiderById', error);
      return { error: error.message };
    }
  }

}
