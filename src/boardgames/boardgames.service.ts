import { Injectable } from '@nestjs/common';
import { CreateBoardgameDto } from './dto/create-boardgame.dto.js';
import { UpdateBoardgameDto } from './dto/update-boardgame.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BoardgamesService {
  constructor(private readonly db: PrismaService) {}
  create(createBoardgameDto: CreateBoardgameDto) {
    return 'This action adds a new boardgame';
  }

  findAll() {
    return this.db.boardgame.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} boardgame`;
  }

  update(id: number, updateBoardgameDto: UpdateBoardgameDto) {
     return this.db.boardgame.update({
      data: updateBoardgameDto, 
      where: {id}
    });
  }

  remove(id: number) {
    return `This action removes a #${id} boardgame`;
  }
}
