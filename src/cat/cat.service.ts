import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'MEOW... -IYA-HA-HA-HA-HA';
  }

  public introduce(): string {
    return 'My name is Tom';
  }
}
