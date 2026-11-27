import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service.js';
import express from 'express';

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
}
