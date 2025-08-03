import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './book.model';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private idCounter = 1;

  getAll(): Book[] {
    return this.books;
  }

  getOne(id: number): Book {
    const book = this.books.find(b => b.id === id);
    if (!book) throw new NotFoundException(`Book with id ${id} not found`);
    return book;
  }

  create(dto: CreateBookDto): Book {
    const newBook: Book = {
      id: this.idCounter++,
      ...dto,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, dto: CreateBookDto): Book {
    const book = this.getOne(id);
    book.title = dto.title;
    book.author = dto.author;
    return book;
  }

  delete(id: number): void {
    const index = this.books.findIndex(b => b.id === id);
    if (index === -1) throw new NotFoundException(`Book with id ${id} not found`);
    this.books.splice(index, 1);
  }
}
