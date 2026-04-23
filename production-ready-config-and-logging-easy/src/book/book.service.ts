import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class BookService {
  private books = [
    { id: 1, title: 'Book 1', author: 'Author 1' },
    { id: 2, title: 'Book 2', author: 'Author 2' },
    { id: 3, title: 'Book 3', author: 'Author 3' },
  ];

  findAll() {
    return this.books;
  }

  findById(id: number) {
    const book = this.books.find(b => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return book;
  }
}
