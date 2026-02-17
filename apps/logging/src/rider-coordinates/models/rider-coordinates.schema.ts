import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';


export type RiderCoordinateDocument = HydratedDocument<RiderCoordinate>;

@Schema()
export class RiderCoordinate {

    @Prop()
    lat: number;

    @Prop()
    lng: number;

    @Prop({ required: true })
    rider: string;
}


export const RiderCoordinateSchema = SchemaFactory.createForClass(RiderCoordinate);