import {
    Controller, Get, Post, Param, Body, Put, Delete, ParseIntPipe,
    UsePipes, ValidationPipe
  } from '@nestjs/common';
  import { BooksService } from './books.service';
  import { CreateBookDto } from './dto/create-book.dto';
  
  @Controller('books')
  export class BooksController {
    constructor(private readonly booksService: BooksService) {}
  
    @Get()
    getAll() {
      return this.booksService.getAll();
    }
  
    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number) {
      return this.booksService.getOne(id);
    }
  
    @Post()
    @UsePipes(new ValidationPipe({ whitelist: true }))
    create(@Body() dto: CreateBookDto) {
      return this.booksService.create(dto);
    }
  
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateBookDto) {
      return this.booksService.update(id, dto);
    }
  
    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
      return this.booksService.delete(id);
    }
  }
  