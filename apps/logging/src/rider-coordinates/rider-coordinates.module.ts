import { Module } from '@nestjs/common';
import { RiderCoordinatesController } from './rider-coordinates.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { RiderCoordinate, RiderCoordinateSchema } from './models/rider-coordinates.schema';
import { RiderCoordinatesService } from './rider-coordinates.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [MongooseModule.forFeature(
    [{ name: RiderCoordinate.name, schema: RiderCoordinateSchema }]
  ),
  ClientsModule.register([
    {
      name: 'RIDER_SERVICE', transport: Transport.TCP,
      // options: { host: '127.0.0.1', port: 3000 },
    }
  ])
  ],
  controllers: [RiderCoordinatesController],
  providers: [RiderCoordinatesService]
})
export class RiderCoordinatesModule { }
