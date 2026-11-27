import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service.js';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }

  @Get('greet/:id/:id2')
  public introduce(@Param('id') param: any, @Query('name') query: any): string {
    console.log('param:', param);
    console.log('query:', query);
    return this.dogService.introduce();
  }

  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body:', body);
    return this.dogService.modifyDetail();
  }
}
