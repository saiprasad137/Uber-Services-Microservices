import { Body, Inject, Injectable } from '@nestjs/common';
import { CreateCoordinatesDto } from './dto/create-coordinates.dto';
import { InjectModel } from '@nestjs/mongoose';
import { RiderCoordinate } from './models/rider-coordinates.schema';
import { Model } from 'mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class RiderCoordinatesService {


    constructor(
        @InjectModel(RiderCoordinate.name)
        private readonly riderCoordinateModel: Model<RiderCoordinate>,
        @Inject('RIDER_SERVICE') private client: ClientProxy
    ) { }

    async onModuleInit() {
        console.log('Connecting to RIDER_SERVICE...');
        await this.client.connect();
        console.log('Connected to RIDER_SERVICE');
    }

    public async getRiderCoordinates(riderId: string) {

        const coordinates = await this.riderCoordinateModel.find({ rider: riderId });
        console.log('coordinates', coordinates);
        console.log('riderid', riderId);
        const pattern = { cmd: 'get-rider' };
        const payload = { id: riderId };
        console.log('payload', payload);
        try {
            const rider = await firstValueFrom(this.client.send(pattern, payload));
            console.log('rider', rider);
            return { coordinates, rider };
        } catch (error) {
            console.error('errror in rider coordinaes service', error);
            return error;
        }
    }

    public async saveRiderCoordinates(createCoordinatesDto: CreateCoordinatesDto) {

        return await this.riderCoordinateModel.create(createCoordinatesDto);

    }
}
